
// SUA Glow Core Interaction Script

/**
 * Navigation Injection & Initialization
 * Uses the cached NAVBAR_HTML string from navbar.js for instant, local loading
 */
function initNavigation() {
  const navPlaceholder = document.getElementById('nav-placeholder');
  if (!navPlaceholder) return;

  // Use the pre-loaded string from navbar.js
  if (typeof NAVBAR_HTML !== 'undefined') {
    // Check if we are in a subfolder (e.g., education/ or dev-tools/)
    const isSubfolder = window.location.pathname.includes('/education/') || window.location.pathname.includes('/dev-tools/');
    let html = NAVBAR_HTML;
    
    if (isSubfolder) {
      // Prepend ../ to links that don't already have it and aren't absolute/hash
      html = html.replace(/(href|src)="(?!(http|https|\/|#|\.\.\/))([^"]+)"/g, '$1="../$3"');
    }
    
    navPlaceholder.innerHTML = html;

    // Trigger icon creation for newly injected nav
    if (window.lucide) {
      lucide.createIcons();
    }

    // Close mega menu when clicking outside
    document.addEventListener('click', (e) => {
      const mega = document.querySelector('.nav-item-mega');
      if (mega && !mega.contains(e.target)) {
        mega.classList.remove('is-open');
      }
    });

    // Initialize Nav-Dependent Components
    initMobileDrawer();
    initMobileAccordions();
    initNavThemeLogic();
    initDesktopNavTransition();
    initSearch();

    // Smooth scroll for anchors
    initAnchorScroll();
  } else {
    console.warn('NAVBAR_HTML is not defined. Ensure navbar.js is loaded.');
  }
}

/**
 * Footer Injection & Initialization
 */
function initFooter() {
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (!footerPlaceholder) return;

  if (typeof FOOTER_HTML !== 'undefined') {
    const isSubfolder = window.location.pathname.includes('/education/') || window.location.pathname.includes('/dev-tools/');
    let html = FOOTER_HTML;
    
    if (isSubfolder) {
      html = html.replace(/(href|src)="(?!(http|https|\/|#|\.\.\/))([^"]+)"/g, '$1="../$3"');
    }
    
    footerPlaceholder.innerHTML = html;

    if (window.lucide) {
      lucide.createIcons();
    }
  } else {
    console.warn('FOOTER_HTML is not defined. Ensure footer.js is loaded.');
  }
}

/**
 * Near Me Section Injection
 * Uses the NEARME_HTML string from nearme.js or footer.js
 * Automatically positions the Near Me section directly above the footer on each page
 */
function initNearMe() {
  const footerPlaceholder = document.getElementById('footer-placeholder');
  let placeholder = document.getElementById('nearme-placeholder');
  const finalCta = document.getElementById('final-consultation-cta') || 
                   document.querySelector('.final-consultation-cta');
  
  const targetElement = finalCta || footerPlaceholder;

  // If nearme-placeholder exists elsewhere in the DOM, move it directly above final CTA or footer
  if (placeholder && targetElement && placeholder.nextElementSibling !== targetElement) {
    targetElement.parentNode.insertBefore(placeholder, targetElement);
  }

  // If no nearme-placeholder exists on the page, dynamically create it directly above targetElement
  if (!placeholder && targetElement) {
    placeholder = document.createElement('div');
    placeholder.id = 'nearme-placeholder';
    targetElement.parentNode.insertBefore(placeholder, targetElement);
  }

  if (!placeholder) return;

  if (typeof NEARME_HTML !== 'undefined') {
    placeholder.innerHTML = NEARME_HTML;

    // Fill in product name from data-product attribute or determine from page title
    let productName = placeholder.dataset.product || '';
    if (!productName) {
      const pageTitle = document.title ? document.title.split('|')[0].split('—')[0].split('–')[0].trim() : '';
      if (pageTitle && !pageTitle.toLowerCase().includes('home') && !pageTitle.toLowerCase().includes('sua glow') && !pageTitle.toLowerCase().includes('sua k-glow')) {
        productName = pageTitle;
      } else {
        productName = 'SUA GLOW';
      }
    }

    const productEl = placeholder.querySelector('#nearme-product');
    if (productEl) {
      productEl.textContent = productName;
    }
  }
}

/**
 * "We're Moving" Announcement Banner Injection
 */
function initMovingBanner() {
  const placeholder = document.getElementById('moving-banner-placeholder');
  if (!placeholder) return;

  if (typeof MOVING_BANNER_HTML !== 'undefined') {
    const isSubfolder = window.location.pathname.includes('/education/') || window.location.pathname.includes('/dev-tools/');
    let html = MOVING_BANNER_HTML;

    if (isSubfolder) {
      html = html.replace(/(href|src)="(?!(http|https|\/|#|\.\.\/|tel:|mailto:))([^"]+)"/g, '$1="../$3"');
    }

    placeholder.innerHTML = html;

    if (window.lucide) {
      lucide.createIcons();
    }

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    placeholder.querySelectorAll('.animate-on-scroll').forEach(el => revealObserver.observe(el));

    placeholder.querySelectorAll('[data-copy-moving-address]').forEach(btn => {
      btn.addEventListener('click', () => {
        const addr = btn.getAttribute('data-copy-moving-address');
        const label = btn.querySelector('[data-copy-label]');
        if (!addr || !navigator.clipboard) return;
        navigator.clipboard.writeText(addr).then(() => {
          if (label) {
            const orig = label.textContent;
            label.textContent = 'Address Copied';
            setTimeout(() => { label.textContent = orig; }, 2000);
          }
        }).catch(() => {});
      });
    });
  }
}

/**
 * Front-Page Relocation Announcement Entry Modal
 * Shows immediately on homepage load (once per session, or forced with ?show-move-modal=1)
 * and requires visitors to click Close / Continue to Site (or press Escape) before entering.
 */
function initMovingModal() {
  if (typeof MOVING_MODAL_HTML === 'undefined') return;

  const STORAGE_KEY = 'sua_moving_modal_dismissed';
  let activeModal = null;
  let previouslyFocused = null;
  let prevHtmlOverflow = '';
  let prevBodyOverflow = '';
  let keydownHandler = null;
  let closeTimer = null;
  let nudgeTimer = null;

  function isReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function nudgeCloseButtons(modal) {
    const closeBtns = modal.querySelectorAll('[data-close-moving-modal]');
    closeBtns.forEach(btn => btn.classList.remove('is-nudged'));
    // Force reflow so rapid backdrop clicks replay the nudge pulse
    void modal.offsetWidth;
    closeBtns.forEach(btn => btn.classList.add('is-nudged'));
    clearTimeout(nudgeTimer);
    nudgeTimer = setTimeout(() => {
      closeBtns.forEach(btn => btn.classList.remove('is-nudged'));
    }, 620);
  }

  function getFocusableElements(modal) {
    return Array.from(modal.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(el => el.offsetParent !== null);
  }

  function closeModal() {
    if (!activeModal) return;
    const modal = activeModal;
    activeModal = null;

    modal.classList.remove('is-open', 'visible');
    document.documentElement.style.overflow = prevHtmlOverflow;
    document.body.style.overflow = prevBodyOverflow;

    if (keydownHandler) {
      document.removeEventListener('keydown', keydownHandler);
      keydownHandler = null;
    }

    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch (e) {}

    const cleanup = () => {
      if (modal.parentNode) modal.parentNode.removeChild(modal);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function' && previouslyFocused.isConnected) {
        try { previouslyFocused.focus({ preventScroll: true }); } catch (e) {}
      }
      previouslyFocused = null;
    };

    clearTimeout(closeTimer);
    if (isReducedMotion()) {
      cleanup();
    } else {
      closeTimer = setTimeout(cleanup, 300);
    }
  }

  function openModal() {
    clearTimeout(closeTimer);
    let modal = document.getElementById('moving-announcement-modal');
    if (!modal) {
      const wrapper = document.createElement('div');
      const isSubfolder = window.location.pathname.includes('/education/') || window.location.pathname.includes('/dev-tools/');
      let html = MOVING_MODAL_HTML;
      if (isSubfolder) {
        html = html.replace(/(href|src)="(?!(http|https|\/|#|\.\.\/|tel:|mailto:))([^"]+)"/g, '$1="../$3"');
      }
      wrapper.innerHTML = html.trim();
      modal = wrapper.firstElementChild;
      document.body.appendChild(modal);
      if (window.lucide) {
        lucide.createIcons();
      }
    }

    if (activeModal === modal) return;
    activeModal = modal;

    previouslyFocused = document.activeElement;
    prevHtmlOverflow = document.documentElement.style.overflow;
    prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    modal.querySelectorAll('[data-close-moving-modal]').forEach(btn => {
      btn.addEventListener('click', closeModal);
    });

    // Clicking outside the card does NOT close it — nudge the close controls instead
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        nudgeCloseButtons(modal);
      }
    });

    keydownHandler = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getFocusableElements(modal);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', keydownHandler);

    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      requestAnimationFrame(() => {
        modal.classList.add('visible');
      });
    });

    const primaryClose = modal.querySelector('[data-close-moving-modal]');
    if (primaryClose) {
      setTimeout(() => {
        try { primaryClose.focus({ preventScroll: true }); } catch (e) {}
      }, 60);
    }
  }

  window.openMovingAnnouncementModal = openModal;

  // Auto-open only on the front page
  if (!document.body.classList.contains('home-page')) return;

  const forceShow = new URLSearchParams(window.location.search).get('show-move-modal') === '1';
  let dismissed = false;
  try {
    dismissed = window.sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch (e) {}

  if (forceShow || !dismissed) {
    openModal();
  }
}

/**
 * Oligio X Banner Section Injection
 */
function initOligioBanner() {
  const placeholder = document.getElementById('oligio-banner-placeholder');
  if (!placeholder) return;

  if (typeof OLIGIO_BANNER_HTML !== 'undefined') {
    const isSubfolder = window.location.pathname.includes('/education/') || window.location.pathname.includes('/dev-tools/');
    let html = OLIGIO_BANNER_HTML;
    
    if (isSubfolder) {
      html = html.replace(/(href|src)="(?!(http|https|\/|#|\.\.\/))([^"]+)"/g, '$1="../$3"');
    }
    
    placeholder.innerHTML = html;

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    placeholder.querySelectorAll('.animate-on-scroll').forEach(el => revealObserver.observe(el));
  }
}

/**
 * News Section Injection & Initialization
 */
function initNews() {
  const newsPlaceholder = document.getElementById('news-placeholder');
  if (!newsPlaceholder) return;

  if (typeof NEWS_HTML !== 'undefined') {
    newsPlaceholder.innerHTML = NEWS_HTML;

    // Trigger animations for newly injected news cards
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    newsPlaceholder.querySelectorAll('.animate-on-scroll').forEach(el => revealObserver.observe(el));

    if (window.lucide) {
      lucide.createIcons();
    }
  }
}

/**
 * Sophia Yang Bio Section Injection
 */
function initSophia() {
  const placeholder = document.getElementById('sophia-placeholder');
  if (!placeholder) return;

  if (typeof SOPHIA_HTML !== 'undefined') {
    const isSubfolder = window.location.pathname.includes('/education/') || window.location.pathname.includes('/dev-tools/');
    let html = SOPHIA_HTML;
    
    if (isSubfolder) {
      html = html.replace(/(href|src)="(?!(http|https|\/|#|\.\.\/))([^"]+)"/g, '$1="../$3"');
    }
    
    placeholder.innerHTML = html;

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    placeholder.querySelectorAll('.animate-on-scroll').forEach(el => revealObserver.observe(el));
  }
}

/**
 * Medical Oversight Injection & Initialization
 */
function initOversight() {
  const placeholder = document.getElementById('oversight-placeholder');
  if (!placeholder) return;

  if (typeof OVERSIGHT_HTML !== 'undefined') {
    const isSubfolder = window.location.pathname.includes('/education/') || window.location.pathname.includes('/dev-tools/') || window.location.pathname.includes('/internal/');
    const treatmentName = placeholder.dataset.treatment || 'treatment';
    let html = OVERSIGHT_HTML.replace('{treatment}', treatmentName);
    
    if (isSubfolder) {
      html = html.replace(/(href|src)="(?!(http|https|\/|#|\.\.\/))([^"]+)"/g, '$1="../$3"');
    }
    
    placeholder.innerHTML = html;

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    placeholder.querySelectorAll('.animate-on-scroll').forEach(el => revealObserver.observe(el));
    
    if (window.lucide) {
      lucide.createIcons();
    }
  }
}

/**
 * Mobile Navigation Drawer Logic
 */
function initMobileDrawer() {
  const menuBtn = document.getElementById('menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('drawer-close');

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      mobileDrawer.classList.remove('hidden');
      setTimeout(() => mobileDrawer.classList.add('open'), 10);
      document.body.style.overflow = 'hidden';
      menuBtn.setAttribute('aria-expanded', 'true');
    });
  }

  if (drawerClose && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.classList.remove('open');
      setTimeout(() => mobileDrawer.classList.add('hidden'), 400);
      document.body.style.overflow = '';
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    };

    drawerClose.addEventListener('click', closeDrawer);

    // Close drawer when any link is clicked within it
    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeDrawer);
    });

    // Close drawer on Escape key press
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileDrawer.classList.contains('hidden')) {
        closeDrawer();
      }
    });
  }
}

/**
 * Mobile Accordion (Menu) Logic
 */
function initMobileAccordions() {
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const accordion = trigger.closest('.mobile-accordion');
      const content = (accordion && accordion.querySelector('.accordion-content')) || trigger.nextElementSibling;
      if (!content) return;

      content.classList.toggle('hidden');
      const isHidden = content.classList.contains('hidden');
      trigger.setAttribute('aria-expanded', String(!isHidden));

      const icons = trigger.querySelectorAll('[data-lucide]');
      const icon = icons.length ? icons[icons.length - 1] : null;
      if (icon && window.lucide) {
        const iconClass = icon.getAttribute('class') || 'w-4 h-4 text-charcoal/50';
        const replacement = document.createElement('i');
        replacement.setAttribute('data-lucide', isHidden ? 'plus' : 'minus');
        replacement.setAttribute('class', iconClass);
        icon.replaceWith(replacement);
        lucide.createIcons();
      }

      if (!isHidden) {
        content.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
}

/**
 * Navbar Scroll and Smart Theme (Dark/Light) Switching
 */
function initNavThemeLogic() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const hero = document.getElementById('hero');
  const hasDarkTheme = hero && hero.dataset.navTheme === 'dark';

  // Set initial theme
  if (hasDarkTheme) {
    navbar.classList.add('nav-dark-theme');
  }

  // Scroll Background Transition - Only handles the white background/blur, no color edits
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('nav-scrolled');
      if (hasDarkTheme) navbar.classList.remove('nav-dark-theme');
    } else {
      navbar.classList.remove('nav-scrolled');
      if (hasDarkTheme) navbar.classList.add('nav-dark-theme');
    }
  });
}

/**
 * Desktop Nav Breakpoint Animation
 * Detects when crossing the lg (1024px) breakpoint and plays
 * a staggered fade-out / fade-in animation on nav items.
 */
function initDesktopNavTransition() {
  const menu = document.querySelector('.desktop-nav-menu');
  if (!menu) return;

  const mq = window.matchMedia('(min-width: 1180px)');
  let wasDesktop = mq.matches;

  // Set initial state without animation
  if (!mq.matches) {
    menu.classList.add('nav-collapsed');
  }

  mq.addEventListener('change', (e) => {
    const items = menu.children;

    if (!e.matches && wasDesktop) {
      // Shrinking to mobile — play fade-out
      menu.classList.add('nav-fading-out');
      menu.classList.remove('nav-collapsed');

      // Stagger each item (reverse order for fade-out)
      const total = items.length;
      Array.from(items).forEach((item, i) => {
        item.style.transitionDelay = `${(total - 1 - i) * 40}ms`;
      });

      // After animation, collapse
      setTimeout(() => {
        menu.classList.remove('nav-fading-out');
        menu.classList.add('nav-collapsed');
        Array.from(items).forEach(item => item.style.transitionDelay = '');
      }, 450);

    } else if (e.matches && !wasDesktop) {
      // Expanding to desktop — play fade-in
      menu.classList.remove('nav-collapsed');
      menu.classList.add('nav-fading-in');

      // Stagger each item
      Array.from(items).forEach((item, i) => {
        item.style.transitionDelay = `${i * 60}ms`;
      });

      setTimeout(() => {
        menu.classList.remove('nav-fading-in');
        Array.from(items).forEach(item => item.style.transitionDelay = '');
      }, 500);
    }

    wasDesktop = e.matches;
  });
}

/**
 * Initial Render & Animation Setup
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Kick off Nav & Footer Load
  initNavigation();
  initFooter();
  initNearMe();
  initMovingBanner();
  initMovingModal();
  initOligioBanner();
  initNews();
  initSophia();
  initOversight();
  initAccessibilityWidget();
  initFloatingActionBar();
  initStagingFloatingWidget();

  // 2. Setup Reveal Animations
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach(el => revealObserver.observe(el));

  // 3. Modal Init
  initModals();

  // 4. Contact Form Init
  initContactForm();

  // 5. Hero Video Scroll
  initHeroVideoScroll();

  // 6. Scar Carousel
  initScarCarousel();

  // 7. Glow Card Tracking
  initGlowCardTracking();

  // 8. Story Carousel
  initStoryCarousel();

  // 9. Cookie Consent Banner
  initCookieConsent();

  // 10. Hero Collage Movement Physics (Scroll Parallax & 3D Cursor Physics)
  initHeroCollagePhysics();

  // 11. Digital Twin Typography Parallax
  initDigitalTwinTypographyParallax();
});

/**
 * Digital Twin Kinetic Typography Parallax & Vertical Scrolling Tracks
 * Powers independent vertical scrolling speeds for 'TURN IT', 'ZOOM IN', 'COMPARE', 'LOOK CLOSER'
 */
function initDigitalTwinTypographyParallax() {
  const container = document.getElementById('interactive-twin-showcase') || document.getElementById('twin-scroll-container');
  if (!container) return;

  const words = container.querySelectorAll('.twin-scroll-word, .twin-parallax-word');
  if (!words || words.length === 0) return;

  let ticking = false;

  function updateTypographyScroll() {
    const rect = container.getBoundingClientRect();
    const windowH = window.innerHeight;

    // Check if container is in or near viewport
    if (rect.top < windowH && rect.bottom > 0) {
      // Calculate how far we have scrolled relative to the top of the container
      const scrolledPastTop = windowH - rect.top;

      words.forEach((word) => {
        const speed = parseFloat(word.dataset.speed) || 0.25;
        // Continuous smooth vertical translation proportional to scroll distance
        const translateY = scrolledPastTop * speed;
        word.style.transform = `translate3d(0, ${translateY}px, 0)`;
      });
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateTypographyScroll);
      ticking = true;
    }
  }, { passive: true });

  updateTypographyScroll();
}

/**
 * Hero Collage Movement Physics (Scroll Parallax & 3D Cursor Depth Physics)
 * Automatically discovers hero collage elements on any treatment page.
 */
function initHeroCollagePhysics() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  const collage = hero.querySelector('.relative.w-full.flex.items-center.justify-center') ||
                  hero.querySelector('.lg\\:col-span-6 .relative') ||
                  hero.querySelector('.lg\\:col-span-5 .relative');
  if (!collage) return;

  const children = Array.from(collage.children);
  if (children.length < 2) return;

  let badgeCard = null;
  let modelCard = null;
  let deviceCard = null;
  let glitterCard = null;

  children.forEach(child => {
    if (child.querySelector('img[src*="glitter"]')) {
      glitterCard = child;
    } else if (child.querySelector('#textCircleBanner') || child.querySelector('path[d*="m -36"]') || (child.classList.contains('float-slow') && !child.querySelector('img[src*="rejuran"]'))) {
      badgeCard = child;
    } else if (child.classList.contains('bg-white') || child.querySelector('img[src*="product"]') || child.querySelector('img[src*="device"]') || child.querySelector('img[src*="hero"]') || child.querySelector('img[src*="vials"]') || child.querySelector('img[src*="rejuran"]')) {
      deviceCard = child;
    } else if (child.querySelector('img[src*="model"]') || child.querySelector('img[src*="portrait"]') || child.classList.contains('bg-[#131619]')) {
      modelCard = child;
    }
  });

  if (!modelCard && children.length >= 2) {
    modelCard = children.find(c => c !== badgeCard && c !== glitterCard && !c.classList.contains('bg-white'));
  }
  if (!deviceCard && children.length >= 2) {
    deviceCard = children.find(c => c !== badgeCard && c !== modelCard && c !== glitterCard);
  }

  const bgGlow = hero.querySelector('.absolute.inset-0.z-0');

  // Set smooth transition behavior
  if (modelCard) modelCard.style.transition = 'transform 0.15s ease-out';
  if (deviceCard) deviceCard.style.transition = 'transform 0.15s ease-out';
  if (badgeCard) badgeCard.style.transition = 'transform 0.15s ease-out';
  if (glitterCard) glitterCard.style.transition = 'transform 0.15s ease-out';

  // Scroll Parallax Physics (Active on page scroll only)
  let ticking = false;
  let currentScrollY = window.scrollY;

  function updateScrollPhysics() {
    currentScrollY = window.scrollY;
    if (currentScrollY < window.innerHeight * 1.5) {
      const modelY = currentScrollY * 0.12;
      const deviceY = currentScrollY * -0.16;
      const badgeY = currentScrollY * -0.24;
      const bgY = currentScrollY * 0.28;
      const glitterY = currentScrollY * 0.06;

      if (bgGlow) bgGlow.style.transform = `translate3d(0, ${bgY}px, 0)`;
      if (modelCard) modelCard.style.transform = `translate3d(0, ${modelY}px, 0)`;
      if (deviceCard) deviceCard.style.transform = `translate3d(0, ${deviceY}px, 0)`;
      if (badgeCard) badgeCard.style.transform = `translate3d(0, ${badgeY}px, 0) rotate(${currentScrollY * 0.1}deg)`;
      if (glitterCard) glitterCard.style.transform = `translate3d(0, ${glitterY}px, 0)`;
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateScrollPhysics);
      ticking = true;
    }
  }, { passive: true });

  updateScrollPhysics();
}

function initHeroVideoScroll() {
  const video = document.getElementById('hero-scroll-video');
  if (!video) return;

  // If on mobile (<= 768px width), let the video autoplay continuously and bypass scrub logic entirely
  if (window.innerWidth <= 768) {
    video.autoplay = true;
    video.play().catch(() => { });
    return; // Early exit so we don't attach scroll listeners
  }

  // DESKTOP LOGIC:
  // Force load for iOS/Desktop without the HTML autoplay attribute visual jump
  const playPromise = video.play();
  if (playPromise !== undefined) {
    playPromise.then(() => {
      video.pause();
    }).catch(() => {
      video.pause();
    });
  }

  let targetTime = 0;
  let currentTime = 0;
  let animFrameId = null;

  const renderLoop = () => {
    // Smooth linear interpolation (lerp factor 0.08 for fluid motion)
    const diff = targetTime - currentTime;
    if (Math.abs(diff) > 0.001) {
      currentTime += diff * 0.08;
      if (!isNaN(video.duration) && video.duration > 0) {
        video.currentTime = Math.max(0, Math.min(currentTime, video.duration));
      }
    }
    animFrameId = requestAnimationFrame(renderLoop);
  };

  const handleScrollAndScrub = () => {
    video.currentTime = 0.01;
    currentTime = 0.01;
    targetTime = 0.01;

    // Start continuous smooth render loop
    if (!animFrameId) {
      animFrameId = requestAnimationFrame(renderLoop);
    }

    window.addEventListener('scroll', () => {
      const maxScroll = window.innerHeight * 1.5;
      let fraction = window.scrollY / maxScroll;
      fraction = Math.max(0, Math.min(fraction, 1));

      if (!isNaN(video.duration) && video.duration > 0) {
        targetTime = video.duration * fraction;
      }
    }, { passive: true });
  };

  if (video.readyState >= 1) {
    handleScrollAndScrub();
  } else {
    video.addEventListener('loadedmetadata', handleScrollAndScrub);
  }
}

function initModals() {
  document.querySelectorAll('.trigger-modal').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const dialog = document.getElementById(trigger.dataset.modalTarget);
      if (dialog) {
        dialog.showModal();
        dialog.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  document.querySelectorAll('.close-modal, dialog').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('.close-modal') || e.target.nodeName === 'DIALOG') {
        const dialog = el.closest('dialog') || el;
        dialog.close();
        dialog.classList.add('hidden');
        document.body.style.overflow = '';
      }
    });
  });
}

function initAnchorScroll() {
  document.querySelectorAll('a[href*="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');

      // Handle "#hash" as well as "currentpage.html#hash"
      const isHashOnly = href.startsWith('#');
      const isCurrentPageAnchor = href.includes('#') && window.location.pathname.endsWith(href.split('#')[0]);

      if (isHashOnly || isCurrentPageAnchor) {
        e.preventDefault();
        const targetId = href.substring(href.indexOf('#'));
        const target = document.querySelector(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          // Optionally update the URL hash without reloading
          if (history.pushState) {
            history.pushState(null, null, targetId);
          } else {
            window.location.hash = targetId;
          }
        }
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.classList.remove('hidden', 'text-green-500', 'text-red-500');
    status.classList.add('text-white');
    status.textContent = 'Sending...';

    try {
      const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } });
      if (response.ok) {
        status.classList.add('text-green-500');
        status.textContent = 'Thanks! We will get back to you soon.';
        form.reset();
      } else {
        status.classList.add('text-red-500');
        status.textContent = 'Submission error. Please try again.';
      }
    } catch (error) {
      status.classList.add('text-red-500');
      status.textContent = 'Network error. Please try again.';
    }
  });
}

function initScarCarousel() {
  const container = document.getElementById('scar-carousel-inner');
  if (!container) return;

  const prevBtn = document.getElementById('scar-prev');
  const nextBtn = document.getElementById('scar-next');
  const dotsContainer = document.getElementById('scar-carousel-dots');
  const dots = dotsContainer ? dotsContainer.querySelectorAll('button') : [];

  const totalSlides = 3;
  let currentIndex = 0;

  function updateCarousel() {
    container.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.classList.remove('bg-white/50');
        dot.classList.add('bg-white', 'w-4');
      } else {
        dot.classList.remove('bg-white', 'w-4');
        dot.classList.add('bg-white/50');
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
      updateCarousel();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % totalSlides;
      updateCarousel();
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', (e) => {
      currentIndex = parseInt(e.target.dataset.index);
      updateCarousel();
    });
  });
}

function initGlowCardTracking() {
  const cards = document.querySelectorAll('.glow-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      // Track both X and Y positions
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

function initStoryCarousel() {
  const container = document.getElementById('story-carousel-inner');
  if (!container) return;

  const prevBtn = document.getElementById('story-prev');
  const nextBtn = document.getElementById('story-next');
  const dotsContainer = document.getElementById('story-carousel-dots');
  const dots = dotsContainer ? dotsContainer.querySelectorAll('button') : [];

  const totalSlides = 3;
  let currentIndex = 0;

  function updateCarousel() {
    container.style.transform = `translateX(-${currentIndex * (100 / 3)}%)`;

    dots.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.classList.remove('bg-white/60');
        dot.classList.add('bg-white', 'ring-2', 'ring-white/20');
      } else {
        dot.classList.remove('bg-white', 'ring-2', 'ring-white/20');
        dot.classList.add('bg-white/60');
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
      updateCarousel();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % totalSlides;
      updateCarousel();
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', (e) => {
      currentIndex = parseInt(e.target.dataset.index);
      updateCarousel();
    });
  });
}

/**
 * Cookie Consent Banner Injection & Logic
 */
function initCookieConsent() {
  if (localStorage.getItem('cookieConsent')) {
    return;
  }

  const banner = document.createElement('div');
  banner.id = 'cookie-consent-banner';
  banner.className = 'fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md bg-[#131619]/95 backdrop-blur-md border border-[#AA987C]/20 rounded-2xl p-6 md:p-8 text-white z-[9999] shadow-2xl transition-all duration-500 translate-y-12 opacity-0';
  
  banner.innerHTML = `
    <div class="flex flex-col gap-4">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-full bg-[#AA987C]/10 flex items-center justify-center text-[#AA987C]">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cookie"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/></svg>
        </div>
        <h5 class="heading-wide text-xs tracking-[0.2em] text-[#AA987C] uppercase font-semibold">This website uses cookies</h5>
      </div>
      <p class="text-xs text-white/70 font-light leading-relaxed">
        We use cookies to personalize content, analyze our traffic, and provide you with a premium, seamless browsing experience. By clicking "Accept All", you consent to our use of cookies.
      </p>
      <div class="flex items-center justify-end gap-3 mt-2">
        <button id="cookie-decline-btn" class="px-5 py-2 bg-transparent hover:bg-white/5 border border-white/10 hover:border-white/20 text-white/85 hover:text-white text-xs font-medium rounded-full tracking-wide transition-colors">
          Decline
        </button>
        <button id="cookie-accept-btn" class="px-5 py-2 bg-[#AA987C] hover:bg-[#968469] text-white text-xs font-semibold rounded-full tracking-wide transition-colors shadow-sm">
          Accept All
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(banner);

  // Trigger smooth enter transition
  setTimeout(() => {
    banner.classList.remove('translate-y-12', 'opacity-0');
  }, 100);

  const acceptBtn = document.getElementById('cookie-accept-btn');
  const declineBtn = document.getElementById('cookie-decline-btn');

  function dismissBanner(consentType) {
    localStorage.setItem('cookieConsent', consentType);
    banner.classList.add('translate-y-12', 'opacity-0');
    setTimeout(() => {
      banner.remove();
    }, 500);
  }

  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      dismissBanner('accepted');
    });
  }

  if (declineBtn) {
    declineBtn.addEventListener('click', () => {
      dismissBanner('declined');
    });
  }
}

/**
 * Full-Screen Search Feature Implementation
 */
function initSearch() {
  const searchTrigger = document.getElementById('search-trigger');
  const mobileSearchTrigger = document.getElementById('mobile-search-trigger');

  const openSearch = (e) => {
    if (e) e.preventDefault();
    createSearchOverlay();
    const overlay = document.getElementById('search-overlay');
    const input = document.getElementById('search-input');
    
    if (overlay) {
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    
    setTimeout(() => {
      if (input) input.focus();
    }, 100);

    ensureSearchIndexLoaded();
  };

  if (searchTrigger) {
    searchTrigger.addEventListener('click', openSearch);
  }
  if (mobileSearchTrigger) {
    mobileSearchTrigger.addEventListener('click', openSearch);
  }
}

function ensureSearchIndexLoaded(callback) {
  if (typeof SEARCH_INDEX !== 'undefined') {
    if (callback) callback();
    return;
  }
  
  const isSubfolder = window.location.pathname.includes('/education/') || window.location.pathname.includes('/dev-tools/');
  const indexPath = isSubfolder ? '../search-index.js' : 'search-index.js';
  
  const script = document.createElement('script');
  script.src = indexPath;
  script.onload = () => {
    console.log('Search index loaded dynamically');
    if (callback) callback();
  };
  script.onerror = () => {
    console.error('Failed to load search index');
  };
  document.head.appendChild(script);
}

function createSearchOverlay() {
  if (document.getElementById('search-overlay')) return;

  const overlay = document.createElement('div');
  overlay.id = 'search-overlay';
  overlay.className = 'fixed inset-0 z-[200] opacity-0 pointer-events-none transition-opacity duration-300 flex flex-col items-center justify-start pt-24 px-4 sm:px-6';

  overlay.innerHTML = `
    <!-- Close Button -->
    <button id="search-close" class="absolute top-6 right-6 text-white/60 hover:text-white transition-colors p-2" aria-label="Close search">
      <i data-lucide="x" class="w-6 h-6"></i>
    </button>
    
    <div class="w-full max-w-2xl flex flex-col gap-6">
      <!-- Search Input Container -->
      <div class="relative w-full search-input-container pb-4 flex items-center gap-4">
        <i data-lucide="search" class="w-6 h-6 text-[#AA987C]"></i>
        <input type="text" id="search-input" placeholder="Search treatments, concerns..." class="bg-transparent border-none text-white text-xl sm:text-2xl font-light w-full focus:outline-none placeholder-white/30" autocomplete="off" />
      </div>

      <!-- Suggested Terms -->
      <div id="search-suggestions" class="flex flex-wrap gap-2 text-xs">
        <span class="text-white/40 uppercase tracking-widest mr-2 self-center font-body text-[10px]">Popular:</span>
        <button class="suggestion-tag search-suggestion-tag px-3 py-1.5 rounded-full font-body">Oligio X</button>
        <button class="suggestion-tag search-suggestion-tag px-3 py-1.5 rounded-full font-body">Skin Boosters</button>
        <button class="suggestion-tag search-suggestion-tag px-3 py-1.5 rounded-full font-body">Botox</button>
        <button class="suggestion-tag search-suggestion-tag px-3 py-1.5 rounded-full font-body">Salmon PN</button>
        <button class="suggestion-tag search-suggestion-tag px-3 py-1.5 rounded-full font-body">Scar Treatment</button>
      </div>

      <!-- Results Panel -->
      <div id="search-results-panel" class="hidden flex-col gap-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
        <div id="search-results-header" class="search-results-header text-[10px] uppercase tracking-widest text-[#AA987C] font-semibold pb-2 font-heading">Results (0)</div>
        <div id="search-results-list" class="flex flex-col gap-4">
          <!-- Dynamically populated -->
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  if (window.lucide) {
    window.lucide.createIcons();
  }

  const closeBtn = document.getElementById('search-close');
  const input = document.getElementById('search-input');
  const resultsPanel = document.getElementById('search-results-panel');
  const resultsList = document.getElementById('search-results-list');
  const resultsHeader = document.getElementById('search-results-header');
  const suggestions = document.querySelectorAll('.suggestion-tag');

  const closeOverlay = () => {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    input.value = '';
    resultsPanel.classList.add('hidden');
    resultsPanel.classList.remove('flex');
    resultsList.innerHTML = '';
  };

  closeBtn.addEventListener('click', closeOverlay);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      closeOverlay();
    }
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeOverlay();
    }
  });

  input.addEventListener('input', () => {
    const val = input.value.trim();
    if (val.length < 2) {
      resultsPanel.classList.add('hidden');
      resultsPanel.classList.remove('flex');
      resultsList.innerHTML = '';
      return;
    }

    ensureSearchIndexLoaded(() => {
      const results = executeSearch(val);
      renderResults(results, val);
    });
  });

  suggestions.forEach(btn => {
    btn.addEventListener('click', () => {
      const term = btn.textContent.trim();
      input.value = term;
      input.focus();
      ensureSearchIndexLoaded(() => {
        const results = executeSearch(term);
        renderResults(results, term);
      });
    });
  });

  function renderResults(results, query) {
    resultsPanel.classList.remove('hidden');
    resultsPanel.classList.add('flex');
    resultsHeader.textContent = `Results (${results.length})`;
    resultsList.innerHTML = '';

    if (results.length === 0) {
      resultsList.innerHTML = `
        <div class="text-white/40 text-sm font-light py-8 text-center font-body">
          No matches found for "${query}". Try searching for popular treatments like Oligio, Skin Boosters, or Botox.
        </div>
      `;
      return;
    }

    results.forEach(res => {
      const link = document.createElement('a');
      link.href = formatResultUrl(res.url);
      link.className = 'group/res search-result-card flex flex-col gap-1 p-4 rounded-xl';
      
      const categoryHtml = res.category ? `<span class="text-[9px] uppercase tracking-widest text-[#AA987C] font-semibold">${res.category}</span>` : '';
      const pageTitleHtml = res.pageTitle && res.pageTitle !== res.title ? `<span class="text-white/40 text-xs font-light ml-2">in ${res.pageTitle}</span>` : '';
      
      const dynSnippet = getDynamicSnippet(res.content, query);
      const highlightedTitle = highlightText(res.title, query);
      const highlightedSnippet = highlightText(dynSnippet, query);

      link.innerHTML = `
        <div class="flex items-baseline justify-between">
          <div class="flex items-baseline flex-wrap">
            <h4 class="text-white text-sm font-medium tracking-wide group-hover/res:text-[#AA987C] transition-colors font-body">${highlightedTitle}</h4>
            ${pageTitleHtml}
          </div>
          ${categoryHtml}
        </div>
        <p class="text-xs text-white/50 leading-relaxed font-light font-body">${highlightedSnippet}</p>
      `;

      link.addEventListener('click', () => {
        closeOverlay();
      });

      resultsList.appendChild(link);
    });
  }
}

function formatResultUrl(url) {
  const isSubfolder = window.location.pathname.includes('/education/') || window.location.pathname.includes('/dev-tools/');
  if (isSubfolder) {
    if (window.location.pathname.includes('/education/') && url.startsWith('education/')) {
      return url.substring(10);
    } else if (window.location.pathname.includes('/dev-tools/') && url.startsWith('dev-tools/')) {
      return url.substring(10);
    } else {
      return '../' + url;
    }
  } else {
    return url;
  }
}

function highlightText(text, query) {
  if (!query) return text;
  const terms = query.split(/\s+/).filter(t => t.length > 0);
  if (terms.length === 0) return text;
  
  terms.sort((a, b) => b.length - a.length);

  const escapedTerms = terms.map(t => t.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'));
  const pattern = new RegExp(`(<[^>]+>)|(${escapedTerms.join('|')})`, 'gi');
  
  return text.replace(pattern, (match, p1, p2) => {
    if (p1) {
      return p1;
    }
    return `<mark class="search-highlight">${p2}</mark>`;
  });
}

function getDynamicSnippet(content, query) {
  const terms = query.toLowerCase().split(/\s+/).filter(t => t.length > 0);
  if (terms.length === 0) {
    return content.substring(0, 160) + (content.length > 160 ? '...' : '');
  }
  
  let minIndex = -1;
  terms.forEach(term => {
    const idx = content.toLowerCase().indexOf(term);
    if (idx !== -1 && (minIndex === -1 || idx < minIndex)) {
      minIndex = idx;
    }
  });
  
  if (minIndex === -1) {
    return content.substring(0, 160) + (content.length > 160 ? '...' : '');
  }
  
  const start = Math.max(0, minIndex - 60);
  const end = Math.min(content.length, minIndex + 100);
  let snippet = content.substring(start, end);
  
  if (start > 0) {
    snippet = '...' + snippet;
  }
  if (end < content.length) {
    snippet = snippet + '...';
  }
  return snippet;
}

function executeSearch(query) {
  if (!query) return [];
  const terms = query.toLowerCase().split(/\s+/).filter(t => t.length > 0);
  if (terms.length === 0) return [];
  
  const results = [];
  
  SEARCH_INDEX.forEach(entry => {
    let score = 0;
    const titleLower = entry.title.toLowerCase();
    const pageTitleLower = entry.pageTitle.toLowerCase();
    const contentLower = entry.content.toLowerCase();
    const categoryLower = entry.category.toLowerCase();
    
    const allTermsMatch = terms.every(term => {
      let termScore = 0;
      if (titleLower.includes(term)) {
        termScore += 10;
        if (titleLower === term) termScore += 10;
      }
      if (pageTitleLower.includes(term)) {
        termScore += 5;
      }
      if (categoryLower.includes(term)) {
        termScore += 8;
      }
      if (contentLower.includes(term)) {
        termScore += 2;
        const matches = contentLower.match(new RegExp(term.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'), 'g'));
        if (matches) {
          termScore += Math.min(matches.length * 0.5, 5);
        }
      }
      
      score += termScore;
      return termScore > 0;
    });
    
    if (allTermsMatch) {
      results.push({
        entry,
        score
      });
    }
  });
  
  results.sort((a, b) => b.score - a.score);
  return results.map(r => r.entry);
}

/**
 * Accessibility Widget Integration
 * Injects the UserWay ADA compliance widget onto the page
 */
function initAccessibilityWidget() {
  // Check if we are in an iframe or similar environment where we don't want it, though usually fine
  const script = document.createElement('script');
  script.src = "https://cdn.userway.org/widget.js";
  // Placeholder account - UserWay free widget
  // The site owner should ideally claim this or update with their own token
  script.setAttribute('data-account', 'p5G5u5U5A9'); 
  // Position 3 = bottom left
  script.setAttribute('data-position', '3'); 
  script.async = true;
  document.body.appendChild(script);
}

/**
 * Floating Quick-Action Bar Integration
 * Centered bottom pill widget matching exact A/B test luxury styling
 * Houses 1-click Book Appointment and Financing actions
 */
function initFloatingActionBar() {
  if (document.getElementById('floating-action-dock')) return;

  const isSubfolder = window.location.pathname.includes('/education/') || 
                      window.location.pathname.includes('/dev-tools/') || 
                      window.location.pathname.includes('/internal/');
  const financingUrl = isSubfolder ? '../financing.html' : 'financing.html';
  const bookingUrl = 'https://suaglow.myaestheticrecord.com/online-booking/';

  const dock = document.createElement('div');
  dock.id = 'floating-action-dock';
  dock.className = 'fixed bottom-5 left-1/2 -translate-x-1/2 sm:bottom-6 z-[9990] font-body select-none transition-all duration-500 pointer-events-auto opacity-0 translate-y-10 pointer-events-none';
  dock.setAttribute('role', 'region');
  dock.setAttribute('aria-label', 'Quick Actions Navigation');

  dock.innerHTML = `
    <!-- Floating Action Dock Card (Amplified Warm Glow & Site Button Match) -->
    <div id="floating-action-card"
      class="rounded-full shadow-[0_15px_45px_rgba(170,152,124,0.6),0_0_35px_rgba(229,184,105,0.7)] hover:shadow-[0_20px_55px_rgba(170,152,124,0.8),0_0_50px_rgba(229,184,105,0.9)] transition-all duration-300 transform hover:scale-[1.03]">
      <!-- Book Appointment CTA Button (Matches Site Hero Button Style with Rollover Edge Glow) -->
      <a href="${bookingUrl}" target="_blank" rel="noopener noreferrer" id="floating-book-btn"
        class="py-4 px-8 text-xs font-semibold tracking-widest bg-[#AA987C] hover:bg-white hover:text-near-black text-white border border-transparent hover:border-[#AA987C] rounded-full transition-all duration-300 shadow-[0_10px_25px_rgba(170,152,124,0.4)] hover:shadow-[0_0_0_2px_#AA987C,0_10px_35px_rgba(170,152,124,0.6),0_0_30px_rgba(229,184,105,0.7)] inline-flex items-center gap-2.5 uppercase font-heading whitespace-nowrap">
        <svg class="w-4 h-4 stroke-[2.2]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        <span>Book Appointment</span>
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
      </a>
    </div>
  `;

  document.body.appendChild(dock);

  // Scroll Trigger: Hide on front-page hero, slide in when scrolling down (>100px)
  function handleFloatingDockScroll() {
    if (window.scrollY > 100) {
      dock.classList.remove('opacity-0', 'translate-y-10', 'pointer-events-none');
      dock.classList.add('opacity-100', 'translate-y-0');
    } else {
      dock.classList.add('opacity-0', 'translate-y-10', 'pointer-events-none');
      dock.classList.remove('opacity-100', 'translate-y-0');
    }
  }

  window.addEventListener('scroll', handleFloatingDockScroll, { passive: true });
  handleFloatingDockScroll();
}

/**
 * Staging Floating Quick-Access Wrench & Dev Tools Modal (with Live Font Editor)
 * Only displays in development / Vercel preview environments (never active on live production suaglow.com).
 * Consolidates the staging hub link, January quick links, and Bound Type body-font editor into a single
 * compact wrench button + obsidian/champagne-gold modal so mobile hero text is never overlapped.
 */
function initStagingFloatingWidget() {
  if (document.getElementById('staging-floating-trigger')) return;

  // Strict Hostname Guard: Only display on Vercel preview/staging or local development environments
  const hostname = window.location.hostname;
  const isDevOrVercel = hostname.includes('vercel.app') ||
                        hostname === 'localhost' ||
                        hostname === '127.0.0.1' ||
                        hostname.endsWith('.local') ||
                        window.location.protocol === 'file:';

  if (!isDevOrVercel) return;

  // Do not render on staging.html itself
  if (window.location.pathname.endsWith('/staging.html') || window.location.pathname.endsWith('/staging')) {
    return;
  }

  // Determine relative path prefix for staging.html, quick links, and assets
  const isSubfolder = window.location.pathname.includes('/education/') ||
                      window.location.pathname.includes('/dev-tools/') ||
                      window.location.pathname.includes('/internal/');
  const prefix = isSubfolder ? '../' : '';
  const stagingUrl = `${prefix}staging.html`;
  const envLabel = hostname.includes('vercel.app') ? 'Vercel Preview' : 'Local Dev';
  const boundCssUrl = window.location.protocol === 'file:'
    ? `${prefix}assets/fonts/bound-type/bound-type.css`
    : '/assets/fonts/bound-type/bound-type.css';

  const STORAGE_ENABLED_KEY = 'suaglow_staging_bound_enabled';
  const STORAGE_FAMILY_KEY = 'suaglow_staging_bound_family';
  const STORAGE_SCALE_KEY = 'suaglow_staging_font_scale';
  const STORAGE_GRAD_KEY = 'suaglow_staging_bound_grad';

  const FAMILY_MAP = {
    sans: {
      label: 'Bound Sans',
      sub: 'Geometric K-beauty clarity',
      stack: "'Bound Sans', system-ui, -apple-system, sans-serif",
    },
    humanist: {
      label: 'Bound Humanist',
      sub: 'Warm editorial readability',
      stack: "'Bound Humanist Sans', system-ui, -apple-system, sans-serif",
    },
  };

  function safeGetStorage(key, fallback) {
    try {
      const val = window.localStorage.getItem(key);
      return val === null ? fallback : val;
    } catch (e) {
      return fallback;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      // Ignore storage errors (private browsing / restricted context)
    }
  }

  function ensureBoundStylesheet() {
    if (!document.getElementById('bound-type-staging-stylesheet')) {
      const link = document.createElement('link');
      link.id = 'bound-type-staging-stylesheet';
      link.rel = 'stylesheet';
      link.href = boundCssUrl;
      document.head.appendChild(link);
    }
  }

  // Inject self-contained styles so no Tailwind rebuild is required on any page
  if (!document.getElementById('staging-floating-tools-style')) {
    const style = document.createElement('style');
    style.id = 'staging-floating-tools-style';
    style.textContent = `
      #staging-floating-trigger {
        position: fixed;
        bottom: 20px;
        right: 16px;
        z-index: 9999;
        user-select: none;
      }

      @media (min-width: 640px) {
        #staging-floating-trigger {
          top: 50%;
          bottom: auto;
          right: 24px;
          transform: translateY(-50%);
        }
      }

      #staging-wrench-btn {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        border-radius: 9999px;
        background: rgba(19, 22, 25, 0.94);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        color: #E5C88B;
        border: 1px solid rgba(229, 200, 139, 0.5);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.6), 0 0 18px rgba(170, 152, 124, 0.28);
        cursor: pointer;
        transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease, color 0.25s ease;
      }

      @media (min-width: 640px) {
        #staging-wrench-btn {
          width: 48px;
          height: 48px;
        }
      }

      #staging-wrench-btn:hover {
        transform: scale(1.08);
        border-color: #E5C88B;
        color: #FFFFFF;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.8), 0 0 26px rgba(229, 200, 139, 0.45);
      }

      #staging-wrench-btn:active {
        transform: scale(0.95);
      }

      #staging-wrench-btn:focus-visible {
        outline: 2px solid #E5C88B;
        outline-offset: 3px;
      }

      #staging-wrench-btn svg {
        transition: transform 0.3s ease;
      }

      #staging-wrench-btn:hover svg {
        transform: rotate(35deg);
      }

      #staging-active-dot {
        position: absolute;
        top: 1px;
        right: 1px;
        width: 10px;
        height: 10px;
        border-radius: 9999px;
        background: #E5C88B;
        border: 2px solid #131619;
        box-shadow: 0 0 8px rgba(229, 200, 139, 0.85);
        opacity: 0;
        transform: scale(0.5);
        transition: opacity 0.2s ease, transform 0.2s ease;
        pointer-events: none;
      }

      #staging-wrench-btn[data-custom-active="true"] #staging-active-dot {
        opacity: 1;
        transform: scale(1);
      }

      .staging-tool-tooltip {
        position: absolute;
        bottom: calc(100% + 10px);
        right: 0;
        padding: 5px 11px;
        border-radius: 9999px;
        background: rgba(19, 22, 25, 0.96);
        font-family: 'Montserrat', sans-serif !important;
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: #E5C88B;
        border: 1px solid rgba(229, 200, 139, 0.35);
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.45);
        white-space: nowrap;
        opacity: 0;
        pointer-events: none;
        transform: translateY(4px);
        transition: opacity 0.2s ease, transform 0.2s ease;
      }

      #staging-wrench-btn:hover .staging-tool-tooltip,
      #staging-wrench-btn:focus-visible .staging-tool-tooltip {
        opacity: 1;
        transform: translateY(0);
      }

      /* Modal Overlay & Card */
      #staging-tools-modal {
        position: fixed;
        inset: 0;
        z-index: 10050;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        background: rgba(5, 7, 12, 0.72);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.22s ease;
      }

      #staging-tools-modal.is-open {
        opacity: 1;
        pointer-events: auto;
      }

      .stm-card {
        width: 100%;
        max-width: 440px;
        max-height: 85vh;
        overflow-y: auto;
        border-radius: 24px;
        background: linear-gradient(160deg, #161A20 0%, #0E1116 100%);
        border: 1px solid rgba(229, 200, 139, 0.32);
        box-shadow: 0 30px 70px rgba(0, 0, 0, 0.75), 0 0 32px rgba(229, 200, 139, 0.12);
        color: #F3EEE6;
        font-family: 'Poppins', system-ui, -apple-system, sans-serif;
        transform: translateY(14px) scale(0.97);
        transition: transform 0.24s cubic-bezier(0.16, 1, 0.3, 1);
      }

      #staging-tools-modal.is-open .stm-card {
        transform: translateY(0) scale(1);
      }

      .stm-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 18px 20px 14px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }

      .stm-title-group {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }

      .stm-icon-badge {
        width: 34px;
        height: 34px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(229, 200, 139, 0.14);
        border: 1px solid rgba(229, 200, 139, 0.35);
        color: #E5C88B;
        flex-shrink: 0;
      }

      .stm-title {
        margin: 0;
        font-family: 'Montserrat', sans-serif !important;
        font-size: 13px;
        font-weight: 800;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: #FFFFFF;
        line-height: 1.2;
      }

      .stm-env-pill {
        display: inline-block;
        margin-top: 3px;
        padding: 2px 8px;
        border-radius: 9999px;
        background: rgba(127, 29, 29, 0.72);
        border: 1px solid rgba(248, 113, 113, 0.55);
        color: #FEE2E2;
        font-family: 'Montserrat', sans-serif !important;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
      }

      .stm-close-btn {
        width: 32px;
        height: 32px;
        border-radius: 9999px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.05);
        color: rgba(255, 255, 255, 0.75);
        font-size: 18px;
        line-height: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
        transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
      }

      .stm-close-btn:hover {
        background: rgba(255, 255, 255, 0.12);
        color: #FFFFFF;
        border-color: rgba(229, 200, 139, 0.45);
      }

      .stm-body {
        padding: 18px 20px 20px;
        display: flex;
        flex-direction: column;
        gap: 18px;
      }

      .stm-section-label {
        margin: 0 0 10px;
        font-family: 'Montserrat', sans-serif !important;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: #E5C88B;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .stm-primary-btn {
        width: 100%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 12px 18px;
        border-radius: 9999px;
        background: linear-gradient(90deg, #EBD6A8 0%, #CFAF75 55%, #AA8B52 100%);
        color: #131619 !important;
        text-decoration: none;
        font-family: 'Montserrat', sans-serif !important;
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
        transition: filter 0.2s ease, transform 0.2s ease;
      }

      .stm-primary-btn:hover {
        filter: brightness(1.08);
        transform: translateY(-1px);
      }

      .stm-quick-grid {
        margin-top: 10px;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }

      .stm-quick-link {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 8px 10px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: rgba(243, 238, 230, 0.9) !important;
        text-decoration: none;
        font-family: 'Montserrat', sans-serif !important;
        font-size: 10px;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        cursor: pointer;
        transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
        text-align: center;
      }

      .stm-quick-link:hover {
        background: rgba(229, 200, 139, 0.12);
        border-color: rgba(229, 200, 139, 0.45);
        color: #FFFFFF !important;
      }

      .stm-divider {
        height: 1px;
        background: rgba(255, 255, 255, 0.08);
      }

      .stm-font-options {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
      }

      .stm-font-btn {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 3px;
        padding: 10px 10px;
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: rgba(243, 238, 230, 0.82);
        cursor: pointer;
        text-align: left;
        transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
      }

      .stm-font-btn:hover {
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(229, 200, 139, 0.4);
      }

      .stm-font-btn[aria-pressed="true"] {
        background: rgba(229, 200, 139, 0.16);
        border-color: #E5C88B;
        color: #FFFFFF;
        box-shadow: 0 0 16px rgba(229, 200, 139, 0.18);
      }

      .stm-font-btn-aa {
        font-size: 16px;
        font-weight: 700;
        color: #E5C88B;
        line-height: 1;
      }

      .stm-font-btn-name {
        font-family: 'Montserrat', sans-serif !important;
        font-size: 9.5px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        line-height: 1.25;
      }

      .stm-font-btn-sub {
        font-size: 9px;
        color: rgba(255, 255, 255, 0.5);
        line-height: 1.2;
      }

      .stm-sliders {
        margin-top: 14px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .stm-slider-row {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .stm-slider-row.is-disabled {
        opacity: 0.45;
      }

      .stm-slider-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 11px;
        color: rgba(243, 238, 230, 0.85);
      }

      .stm-slider-val {
        font-family: 'Montserrat', sans-serif !important;
        font-size: 10.5px;
        font-weight: 700;
        color: #E5C88B;
      }

      .stm-range {
        width: 100%;
        height: 4px;
        border-radius: 9999px;
        background: rgba(255, 255, 255, 0.14);
        accent-color: #E5C88B;
        cursor: pointer;
      }

      .stm-range:disabled {
        cursor: not-allowed;
      }

      .stm-preview-box {
        margin-top: 14px;
        padding: 12px 14px;
        border-radius: 14px;
        background: rgba(0, 0, 0, 0.35);
        border: 1px solid rgba(255, 255, 255, 0.08);
      }

      .stm-preview-tag {
        display: block;
        margin-bottom: 4px;
        font-family: 'Montserrat', sans-serif !important;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: rgba(229, 200, 139, 0.8);
      }

      .stm-preview-text {
        margin: 0;
        color: rgba(255, 255, 255, 0.88);
        font-size: calc(12.5px * var(--staging-font-scale, 1));
        line-height: 1.5;
      }

      .stm-reset-btn {
        background: transparent;
        border: none;
        padding: 0;
        color: rgba(255, 255, 255, 0.55);
        font-family: 'Montserrat', sans-serif !important;
        font-size: 9.5px;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        cursor: pointer;
        text-decoration: underline;
        transition: color 0.2s ease;
      }

      .stm-reset-btn:hover {
        color: #E5C88B;
      }

      /* Bound Type body-only preview override (headers remain Montserrat / Google Sans Flex) */
      html.bound-type-body-active body,
      html.bound-type-body-active .font-body:not(h1):not(h2):not(h3):not(h4):not(h5):not(h6):not(.font-heading):not(.heading-wide):not(.badge-gold),
      html.bound-type-body-active .font-sans:not(h1):not(h2):not(h3):not(h4):not(h5):not(h6):not(.font-heading):not(.heading-wide):not(.badge-gold),
      html.bound-type-body-active .mega-menu-title,
      html.bound-type-body-active .btn-primary,
      html.bound-type-body-active .btn-secondary,
      html.bound-type-body-active .btn-white,
      html.bound-type-body-active .btn-outline-white,
      html.bound-type-body-active .btn-glass,
      html.bound-type-body-active .form-input {
        font-family: var(--staging-bound-font, 'Bound Sans', system-ui, -apple-system, sans-serif) !important;
        font-feature-settings: "kern" 1, "calt" 1;
        font-optical-sizing: none;
        font-variation-settings: "GRAD" var(--bound-grad, 0), "opsz" var(--bound-opsz, 14);
        font-synthesis: none;
      }

      /* Live Body Size Scale preview override */
      html.staging-font-scaled p,
      html.staging-font-scaled li,
      html.staging-font-scaled .font-body {
        font-size: calc(1em * var(--staging-font-scale, 1));
      }
    `;
    document.head.appendChild(style);
  }

  // Single compact floating wrench button (bottom-right on mobile, middle-right on desktop)
  const widget = document.createElement('div');
  widget.id = 'staging-floating-trigger';
  widget.setAttribute('role', 'region');
  widget.setAttribute('aria-label', 'Development Staging Tools');
  widget.innerHTML = `
    <button id="staging-wrench-btn"
            type="button"
            data-custom-active="false"
            aria-haspopup="dialog"
            aria-expanded="false"
            aria-controls="staging-tools-modal"
            aria-label="Open Staging & Font Editor Tools"
            title="Staging & Font Editor">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
      </svg>
      <span id="staging-active-dot" aria-hidden="true"></span>
      <span class="staging-tool-tooltip">Staging Tools</span>
    </button>
  `;
  document.body.appendChild(widget);

  // Obsidian & Champagne-Gold Staging & Font Editor Modal
  const modal = document.createElement('div');
  modal.id = 'staging-tools-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'staging-modal-title');
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = `
    <div class="stm-card" role="document">
      <div class="stm-header">
        <div class="stm-title-group">
          <div class="stm-icon-badge" aria-hidden="true">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
            </svg>
          </div>
          <div>
            <h2 id="staging-modal-title" class="stm-title">Staging &amp; Dev Tools</h2>
            <span class="stm-env-pill">${envLabel} · Hidden on Live</span>
          </div>
        </div>
        <button type="button" class="stm-close-btn" id="stm-close-btn" aria-label="Close Staging Tools">&times;</button>
      </div>

      <div class="stm-body">
        <!-- Panel 1: Staging Navigation -->
        <div>
          <p class="stm-section-label"><span>Staging Navigation</span></p>
          <a href="${stagingUrl}" class="stm-primary-btn">
            <span>Open Staging Hub</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
          <div class="stm-quick-grid">
            <a href="${prefix}specials-january.html" class="stm-quick-link">Jan 2027 Specials</a>
            <a href="${prefix}january-email.html" class="stm-quick-link">Jan Email Studio</a>
            <a href="${prefix}january-social.html" class="stm-quick-link">Jan Social Studio</a>
            <button type="button" id="stm-copy-url-btn" class="stm-quick-link">Copy Page URL</button>
          </div>
        </div>

        <div class="stm-divider"></div>

        <!-- Panel 2: Live Typography / Font Editor -->
        <div>
          <div class="stm-section-label">
            <span>Live Font Editor</span>
            <button type="button" id="stm-reset-font-btn" class="stm-reset-btn">Reset</button>
          </div>

          <div class="stm-font-options" role="group" aria-label="Body font selection">
            <button type="button" class="stm-font-btn" data-font-choice="default" aria-pressed="true">
              <span class="stm-font-btn-aa" style="font-family: 'Poppins', sans-serif;">Aa</span>
              <span class="stm-font-btn-name">Poppins</span>
              <span class="stm-font-btn-sub">Site Default</span>
            </button>
            <button type="button" class="stm-font-btn" data-font-choice="sans" aria-pressed="false">
              <span class="stm-font-btn-aa">Aa</span>
              <span class="stm-font-btn-name">Bound Sans</span>
              <span class="stm-font-btn-sub">Clean Modern</span>
            </button>
            <button type="button" class="stm-font-btn" data-font-choice="humanist" aria-pressed="false">
              <span class="stm-font-btn-aa">Aa</span>
              <span class="stm-font-btn-name">Humanist</span>
              <span class="stm-font-btn-sub">Warm Editorial</span>
            </button>
          </div>

          <div class="stm-sliders">
            <div class="stm-slider-row">
              <div class="stm-slider-head">
                <label for="stm-scale-slider">Body Size Scale</label>
                <span id="stm-scale-val" class="stm-slider-val">100%</span>
              </div>
              <input id="stm-scale-slider" class="stm-range" type="range" min="90" max="115" step="1" value="100">
            </div>

            <div class="stm-slider-row" id="stm-grad-row">
              <div class="stm-slider-head">
                <label for="stm-grad-slider">Bound Grade (GRAD)</label>
                <span id="stm-grad-val" class="stm-slider-val">0</span>
              </div>
              <input id="stm-grad-slider" class="stm-range" type="range" min="-25" max="50" step="5" value="0">
            </div>
          </div>

          <div class="stm-preview-box">
            <span class="stm-preview-tag" id="stm-preview-label">Preview · Poppins (Default)</span>
            <p class="stm-preview-text font-body" id="stm-preview-sample">
              Korean-founded medical aesthetics designed for radiant, chok-chok glass skin.
            </p>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const wrenchBtn = widget.querySelector('#staging-wrench-btn');
  const closeBtn = modal.querySelector('#stm-close-btn');
  const copyUrlBtn = modal.querySelector('#stm-copy-url-btn');
  const resetBtn = modal.querySelector('#stm-reset-font-btn');
  const fontBtns = Array.from(modal.querySelectorAll('[data-font-choice]'));
  const scaleSlider = modal.querySelector('#stm-scale-slider');
  const scaleValEl = modal.querySelector('#stm-scale-val');
  const gradSlider = modal.querySelector('#stm-grad-slider');
  const gradValEl = modal.querySelector('#stm-grad-val');
  const gradRow = modal.querySelector('#stm-grad-row');
  const previewLabel = modal.querySelector('#stm-preview-label');

  let isEnabled = safeGetStorage(STORAGE_ENABLED_KEY, '0') === '1';
  let currentFamily = safeGetStorage(STORAGE_FAMILY_KEY, 'sans');
  if (!FAMILY_MAP[currentFamily]) currentFamily = 'sans';
  let currentScale = Math.min(115, Math.max(90, parseInt(safeGetStorage(STORAGE_SCALE_KEY, '100'), 10) || 100));
  let currentGrad = Math.min(50, Math.max(-25, parseInt(safeGetStorage(STORAGE_GRAD_KEY, '0'), 10) || 0));

  function applyTypographyState() {
    const activeChoice = isEnabled ? currentFamily : 'default';
    const hasCustom = isEnabled || currentScale !== 100 || currentGrad !== 0;

    wrenchBtn.setAttribute('data-custom-active', hasCustom ? 'true' : 'false');
    fontBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.fontChoice === activeChoice ? 'true' : 'false');
    });

    scaleSlider.value = String(currentScale);
    scaleValEl.textContent = `${currentScale}%`;
    gradSlider.value = String(currentGrad);
    gradValEl.textContent = currentGrad > 0 ? `+${currentGrad}` : String(currentGrad);

    if (currentScale !== 100) {
      document.documentElement.style.setProperty('--staging-font-scale', (currentScale / 100).toFixed(2));
      document.documentElement.classList.add('staging-font-scaled');
    } else {
      document.documentElement.style.removeProperty('--staging-font-scale');
      document.documentElement.classList.remove('staging-font-scaled');
    }

    document.documentElement.style.setProperty('--bound-grad', String(currentGrad));

    if (isEnabled) {
      ensureBoundStylesheet();
      const info = FAMILY_MAP[currentFamily] || FAMILY_MAP.sans;
      document.documentElement.style.setProperty('--staging-bound-font', info.stack);
      document.documentElement.classList.add('bound-type-body-active');
      gradSlider.disabled = false;
      gradRow.classList.remove('is-disabled');
      previewLabel.textContent = `Preview · ${info.label} (${currentScale}% · GRAD ${currentGrad > 0 ? '+' : ''}${currentGrad})`;
    } else {
      document.documentElement.classList.remove('bound-type-body-active');
      document.documentElement.style.removeProperty('--staging-bound-font');
      gradSlider.disabled = true;
      gradRow.classList.add('is-disabled');
      previewLabel.textContent = `Preview · Poppins Default (${currentScale}%)`;
    }
  }

  function openModal() {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    wrenchBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    wrenchBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    wrenchBtn.focus();
  }

  wrenchBtn.addEventListener('click', () => {
    if (modal.classList.contains('is-open')) closeModal();
    else openModal();
  });

  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  copyUrlBtn.addEventListener('click', () => {
    const url = window.location.href;
    const orig = copyUrlBtn.textContent;
    const done = () => {
      copyUrlBtn.textContent = 'Copied!';
      setTimeout(() => { copyUrlBtn.textContent = orig; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(done);
    } else {
      done();
    }
  });

  fontBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const choice = btn.dataset.fontChoice;
      if (choice === 'default') {
        isEnabled = false;
        safeSetStorage(STORAGE_ENABLED_KEY, '0');
      } else {
        isEnabled = true;
        currentFamily = choice;
        safeSetStorage(STORAGE_ENABLED_KEY, '1');
        safeSetStorage(STORAGE_FAMILY_KEY, currentFamily);
      }
      applyTypographyState();
    });
  });

  scaleSlider.addEventListener('input', () => {
    currentScale = parseInt(scaleSlider.value, 10) || 100;
    safeSetStorage(STORAGE_SCALE_KEY, String(currentScale));
    applyTypographyState();
  });

  gradSlider.addEventListener('input', () => {
    currentGrad = parseInt(gradSlider.value, 10) || 0;
    safeSetStorage(STORAGE_GRAD_KEY, String(currentGrad));
    applyTypographyState();
  });

  resetBtn.addEventListener('click', () => {
    isEnabled = false;
    currentFamily = 'sans';
    currentScale = 100;
    currentGrad = 0;
    safeSetStorage(STORAGE_ENABLED_KEY, '0');
    safeSetStorage(STORAGE_FAMILY_KEY, 'sans');
    safeSetStorage(STORAGE_SCALE_KEY, '100');
    safeSetStorage(STORAGE_GRAD_KEY, '0');
    applyTypographyState();
  });

  // Apply persisted font preferences immediately on page load
  applyTypographyState();
}

