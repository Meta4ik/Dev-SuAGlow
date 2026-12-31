/**
 * SUA K Glow - Monthly Specials Renderer Engine
 * ---------------------------------------------
 * Dynamically builds the interactive Specials UI with dual views:
 * View 1 (3-Step Interactive Program): Modern web layout with step cards, price tags, and additional featured offers.
 * View 2 (4:5 Print Flyer Poster): Exact 4:5 ratio printable canvas matching your wireframe layout with lower-right prices.
 */

/**
 * January 2027 Specials Renderer (The SUA Glow January Edition — New Year · New Space · New Glow)
 * Obsidian & Champagne-Gold New Year Edition celebrating SUA Glow's new Carrollton studio.
 */
function renderJanuarySpecials(config) {
    const { meta, featuredSteps } = config;
    const isStagingPage = Boolean(meta.isStaging) || (typeof window !== 'undefined' && /specials-january/i.test(window.location.pathname || ''));
    const isEmbeddedOnHome = typeof document !== 'undefined' && Boolean(document.getElementById('index-specials-container'));
    const heroPaddingClass = isEmbeddedOnHome ? 'py-16 md:py-24' : 'pt-44 sm:pt-40 md:pt-36 pb-16 md:pb-24';
    const stagingPillHTML = isStagingPage ? `
            <!-- Unobtrusive Staging Preview Pill -->
            <div class="mb-4 flex justify-center animate-on-scroll fade-up">
                <span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#7F1D1D]/80 border border-red-400/75 text-[9.5px] font-heading font-bold uppercase tracking-[0.2em] text-red-100 backdrop-blur-sm shadow-[0_0_20px_rgba(239,68,68,0.28)]">
                    <span class="inline-block w-1.5 h-1.5 rounded-full bg-red-400 shadow-[0_0_8px_#f87171] animate-pulse"></span>
                    <span>Staging Preview &middot; Pending Approval</span>
                </span>
            </div>` : '';
    if (typeof window !== 'undefined') {
        requestAnimationFrame(() => {
            const snow = document.getElementById('homepage-snow-overlay');
            if (snow) snow.remove();
            if (typeof initNewYearFireworks === 'function') initNewYearFireworks();
        });
    }

    const champagneDivider = (maxWidthClass = 'max-w-xs sm:max-w-sm') => `
        <div class="flex items-center justify-center gap-3 w-full ${maxWidthClass} mx-auto">
            <span class="block flex-1 h-px" style="background: linear-gradient(90deg, transparent 0%, rgba(170, 152, 124, 0.45) 45%, #E5C88B 100%);"></span>
            <span class="w-2 h-2 rotate-45 border border-[#E5C88B] bg-[#E5C88B]/25 shrink-0"></span>
            <span class="block flex-1 h-px" style="background: linear-gradient(270deg, transparent 0%, rgba(170, 152, 124, 0.45) 45%, #E5C88B 100%);"></span>
        </div>
    `;

    const januaryCardsHTML = featuredSteps.map((stepItem, index) => {
        const delayClass = `delay-${(index + 1) * 100}`;
        const imgPosClass = stepItem.imagePosition || 'object-center';
        const imgAspectClass = stepItem.imageAspect || 'aspect-[4/3]';
        const tagsHTML = stepItem.tags ? stepItem.tags.map(tag =>
            `<span class="text-[9.5px] sm:text-[10px] uppercase tracking-wider font-semibold px-3 py-1.5 bg-[#EFE7DA] text-[#3B3328] rounded-full border border-[#D8CBB6]">${tag}</span>`
        ).join(' ') : '';

        const featuresHTML = stepItem.features && stepItem.features.length ? `
            <div class="mt-5 pt-4 border-t border-[#DFD4C3]">
                <span class="text-[10.5px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#7D6644] block mb-2.5">
                    ${stepItem.featuresTitle || 'HIGHLIGHTS'}
                </span>
                <ul class="space-y-1.5 text-xs sm:text-sm text-[#383B3D]/90 font-light">
                    ${stepItem.features.map(f => `
                        <li class="flex items-start gap-2">
                            <i data-lucide="check" class="w-3.5 h-3.5 text-[#8F7650] shrink-0 mt-0.5"></i>
                            <span>${f}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
        ` : '';

        const stepItemsHTML = stepItem.stepItems && stepItem.stepItems.length ? `
            <div class="mt-5 pt-4 border-t border-[#DFD4C3]">
                <span class="text-[10.5px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#7D6644] block mb-3">
                    ${stepItem.stepsTitle || 'PACKAGE BREAKDOWN'}
                </span>
                <div class="space-y-2.5">
                    ${stepItem.stepItems.map(s => `
                        <div class="flex items-start gap-3 bg-white/80 border border-[#E2D8C7] rounded-xl px-3.5 py-2.5">
                            <span class="font-heading text-[11px] font-extrabold text-[#E5C88B] bg-[#131619] rounded-lg px-2 py-1 shrink-0 leading-none mt-0.5 min-w-[24px] text-center">${s.num}</span>
                            <div class="text-left">
                                <span class="font-heading text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#131619] block">${s.title}</span>
                                <span class="font-body text-xs text-[#404345]/90 leading-relaxed font-light block mt-0.5">${s.detail}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : '';

        return `
            <div class="relative overflow-hidden rounded-[28px] border border-[#D8CBB6]/85 hover:border-[#AA987C] p-6 sm:p-8 md:p-10 shadow-[0_22px_55px_rgba(0,0,0,0.5)] hover:shadow-[0_28px_68px_rgba(0,0,0,0.68)] transition-all duration-500 group animate-on-scroll fade-up ${delayClass}" style="background: linear-gradient(145deg, #FDFBF7 0%, #F6F0E6 50%, #ECE2D2 100%); color: #131619;">
                <canvas class="newyear-fireworks-canvas pointer-events-none absolute inset-0 w-full h-full z-0" data-fireworks-zone="card" data-fireworks-index="${index}" aria-hidden="true"></canvas>
                <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

                    <!-- Left Column: 4:3 Photo + Champagne-Ivory Price Box + Obsidian/Gold CTA Button -->
                    <div class="lg:col-span-5 flex flex-col justify-between">
                        <div class="space-y-4">
                            <!-- Framed Promo Image -->
                            <div class="relative w-full ${imgAspectClass} rounded-2xl overflow-hidden border border-[#AA987C]/35 shadow-sm bg-[#F2ECE2]">
                                <img src="${stepItem.image}?v=2" alt="${stepItem.title}" class="w-full h-full object-cover ${imgPosClass} group-hover:scale-103 transition-transform duration-700">
                            </div>

                            <!-- Price Box -->
                            <div class="border border-[#D5C5AC] rounded-2xl p-4 sm:p-5 text-center shadow-xs" style="background: linear-gradient(145deg, #FFFFFF 0%, #F8F3EA 55%, #EDE1CD 100%);">
                                <span class="font-body text-3xl sm:text-4xl font-extrabold tracking-tight block leading-none text-[#131619]">
                                    ${stepItem.price}
                                </span>
                                ${stepItem.priceDetail ? `
                                    <span class="block text-[10px] sm:text-[11px] font-bold text-[#7D6644] uppercase tracking-wider mt-2 leading-snug">
                                        ${stepItem.priceDetail}
                                    </span>
                                ` : ''}
                            </div>
                        </div>

                        <!-- Obsidian & Champagne CTA Button -->
                        <div class="pt-5 mt-auto">
                            <a href="${stepItem.bookingUrl}" target="_blank" class="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 sm:py-4 rounded-full bg-[#131619] hover:bg-[#1E2328] text-[#F5E8CE] border border-[#AA987C]/55 text-[11px] sm:text-xs font-semibold uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 text-center leading-none">
                                <span>${stepItem.ctaText || 'Book Your Treatment'}</span>
                                <i data-lucide="arrow-right" class="w-3.5 h-3.5 text-[#E5C88B] shrink-0"></i>
                            </a>
                        </div>
                    </div>

                    <!-- Right Column: Category + Title + Subtitle + Hook + Description + Highlights/Steps + Tags -->
                    <div class="lg:col-span-7 flex flex-col justify-between py-1 space-y-6 text-left">
                        <div>
                            <span class="text-[10px] sm:text-xs font-bold uppercase tracking-[0.24em] text-[#7D6644] block mb-2">
                                ${stepItem.badge}
                            </span>
                            <h3 class="heading-wide text-2xl sm:text-3xl lg:text-[32px] text-[#131619] font-bold tracking-wide mb-1.5 leading-tight">
                                ${stepItem.title}
                            </h3>
                            <p class="font-heading text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#5C5346] mb-3">
                                ${stepItem.subtitle}
                            </p>
                            ${stepItem.hook ? `
                                <p class="font-serif italic text-sm sm:text-base font-medium text-[#7D6644] tracking-wide mb-3.5">
                                    ${stepItem.hook}
                                </p>
                            ` : ''}
                            <p class="font-body text-xs sm:text-sm md:text-[15px] text-[#35383A]/90 leading-relaxed font-light">
                                ${stepItem.description}
                            </p>

                            ${featuresHTML}
                            ${stepItemsHTML}
                        </div>

                        <!-- Benefits Tags Grid -->
                        <div class="flex flex-wrap gap-2 sm:gap-2.5 pt-4 border-t border-[#DFD4C3]">
                            ${tagsHTML}
                        </div>
                    </div>

                </div>
            </div>
        `;
    }).join(`
        <div class="py-2 flex justify-center animate-on-scroll fade-up">
            ${champagneDivider('max-w-xs sm:max-w-md')}
        </div>
    `);

    return `
    <style>
        .newyear-starlight {
            background-image:
                radial-gradient(1.6px 1.6px at 8% 12%, rgba(255, 240, 200, 0.75), transparent),
                radial-gradient(2px 2px at 19% 28%, rgba(255, 175, 210, 0.55), transparent),
                radial-gradient(1.4px 1.4px at 31% 14%, rgba(155, 215, 255, 0.65), transparent),
                radial-gradient(2.2px 2.2px at 46% 22%, rgba(255, 245, 220, 0.6), transparent),
                radial-gradient(1.5px 1.5px at 64% 9%, rgba(205, 175, 255, 0.6), transparent),
                radial-gradient(2px 2px at 78% 26%, rgba(255, 222, 145, 0.65), transparent),
                radial-gradient(1.6px 1.6px at 91% 16%, rgba(145, 225, 255, 0.7), transparent),
                radial-gradient(1.4px 1.4px at 14% 62%, rgba(255, 220, 150, 0.5), transparent),
                radial-gradient(1.8px 1.8px at 87% 58%, rgba(255, 170, 205, 0.5), transparent),
                radial-gradient(1.5px 1.5px at 26% 84%, rgba(165, 215, 255, 0.5), transparent),
                radial-gradient(2px 2px at 74% 78%, rgba(210, 180, 255, 0.5), transparent);
            background-size: 480px 380px;
        }
        .ny-phrase-glow {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            opacity: 0;
            pointer-events: none;
            will-change: opacity;
            filter: drop-shadow(0 0 12px rgba(255, 255, 255, 0.85));
        }
        .ny-phrase-1 {
            clip-path: inset(33% 66.1% 39% 2.5%);
            animation: nyPulse1 4.2s ease-in-out infinite;
        }
        .ny-phrase-2 {
            clip-path: inset(33% 34.2% 39% 33.9%);
            animation: nyPulse2 4.2s ease-in-out infinite;
        }
        .ny-phrase-3 {
            clip-path: inset(33% 1.0% 39% 65.8%);
            animation: nyPulse3 4.2s ease-in-out infinite;
        }
        @keyframes nyPulse1 {
            0%, 10% { opacity: 0; }
            16%, 27% { opacity: 1; }
            34%, 100% { opacity: 0; }
        }
        @keyframes nyPulse2 {
            0%, 38% { opacity: 0; }
            44%, 55% { opacity: 1; }
            62%, 100% { opacity: 0; }
        }
        @keyframes nyPulse3 {
            0%, 66% { opacity: 0; }
            72%, 85% { opacity: 1; }
            93%, 100% { opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
            .ny-phrase-glow { animation: none !important; opacity: 0 !important; }
        }
        .ny-watermark-img { width: 88vw; max-width: 360px; opacity: 0.22; filter: drop-shadow(0 0 28px rgba(229, 200, 139, 0.18)); }
        @media (min-width: 640px) { .ny-watermark-img { max-width: 540px; opacity: 0.20; } }
        @media (min-width: 768px) { .ny-watermark-img { max-width: 680px; } }
    </style>
    <!-- January 2027 New Year · New Space · New Glow Showcase -->
    <section id="promotions-hero" data-nav-theme="dark" class="${heroPaddingClass} text-white relative overflow-hidden" style="background: linear-gradient(180deg, #070B18 0%, #0D1429 22%, #131129 52%, #0D1224 78%, #070912 100%);">

        <!-- Seamless Top-Edge Midnight Blend Scrim Behind Fixed Nav -->
        <div class="pointer-events-none absolute inset-x-0 top-0 h-52 sm:h-48 md:h-44 z-[2]" style="background: linear-gradient(180deg, #070B18 0%, rgba(7, 11, 24, 0.92) 42%, rgba(7, 11, 24, 0.45) 74%, transparent 100%);" aria-hidden="true"></div>

        <!-- Subtle Multi-Color Starlight & Celebration Dust -->
        <div class="newyear-starlight pointer-events-none absolute inset-0 z-0 opacity-55" aria-hidden="true"></div>

        <!-- Soft Festive Ambient Color Washes (Full-width, shifted below nav so zero top-edge clip) -->
        <div class="pointer-events-none absolute top-16 sm:top-12 inset-x-0 h-[720px] z-0" style="background: radial-gradient(ellipse 55% 48% at 50% 24%, rgba(244, 208, 120, 0.14) 0%, rgba(169, 140, 255, 0.08) 42%, rgba(91, 168, 255, 0.04) 66%, transparent 90%);"></div>
        <div class="pointer-events-none absolute top-[14%] -left-40 w-[560px] h-[560px] rounded-full bg-[#E88BB0]/12 blur-[160px] z-0 animate-pulse" style="animation-duration: 11s;"></div>
        <div class="pointer-events-none absolute top-[34%] -right-40 w-[580px] h-[580px] rounded-full bg-[#5BA8FF]/13 blur-[165px] z-0 animate-pulse" style="animation-duration: 13s;"></div>
        <div class="pointer-events-none absolute top-[62%] -left-36 w-[540px] h-[540px] rounded-full bg-[#A98CFF]/12 blur-[165px] z-0 animate-pulse" style="animation-duration: 12s;"></div>
        <div class="pointer-events-none absolute bottom-[8%] -right-36 w-[560px] h-[560px] rounded-full bg-[#F4D078]/12 blur-[160px] z-0 animate-pulse" style="animation-duration: 10s;"></div>

        <!-- Interactive Mouse-Responsive Celebration Spotlight Glow -->
        <div id="promo-interactive-glow" class="pointer-events-none absolute inset-0 z-0 transition-opacity duration-700 ease-out"
             style="background: radial-gradient(850px circle at var(--mouse-x, 50%) var(--mouse-y, 26%), rgba(244, 208, 120, 0.13) 0%, rgba(232, 139, 176, 0.06) 36%, rgba(103, 183, 255, 0.04) 58%, transparent 76%);">
        </div>

        <!-- Bespoke Serif 2027 Celebration Watermark in Upper Sky -->
        <div class="pointer-events-none select-none absolute top-40 sm:top-32 md:top-28 inset-x-0 flex justify-center z-0 overflow-hidden px-4" aria-hidden="true">
            <img src="assets/january-2027-watermark.png?v=1" alt="" class="ny-watermark-img w-[88vw] max-w-[360px] sm:max-w-[540px] md:max-w-[680px] h-auto object-contain opacity-[0.22] sm:opacity-[0.20] drop-shadow-[0_0_28px_rgba(229,200,139,0.18)]">
        </div>

        <!-- Animated New Year 2027 Fireworks Layer (Behind Content) -->
        <canvas class="newyear-fireworks-canvas pointer-events-none absolute inset-0 w-full h-full z-[1]" data-fireworks-zone="hero" aria-hidden="true"></canvas>

        <div class="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 relative z-10 text-center">

${stagingPillHTML}

            <!-- Header Title -->
            <div class="mb-8 animate-on-scroll fade-up">
                <div class="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-transparent border border-[#E5C88B]/35 mb-2">
                    <span class="text-[10.5px] sm:text-xs font-heading font-bold uppercase tracking-[0.28em] text-[#F4D898]">
                        ${meta.campaignLabel || 'THE SUA GLOW JANUARY EDITION'} 2027
                    </span>
                </div>

                <h1 class="relative mx-auto block" style="max-width: 840px; margin: -10px auto 4px auto;">
                    <img src="assets/january-2027-headline-wide-transparent.webp?v=1" alt="${meta.title || 'NEW YEAR. NEW SPACE. NEW GLOW.'}" class="w-full h-auto block mx-auto select-none" style="filter: drop-shadow(0 0 22px rgba(255, 205, 110, 0.25));">
                    <img src="assets/january-2027-headline-wide-white.webp?v=1" alt="" aria-hidden="true" class="ny-phrase-glow ny-phrase-1 select-none">
                    <img src="assets/january-2027-headline-wide-white.webp?v=1" alt="" aria-hidden="true" class="ny-phrase-glow ny-phrase-2 select-none">
                    <img src="assets/january-2027-headline-wide-white.webp?v=1" alt="" aria-hidden="true" class="ny-phrase-glow ny-phrase-3 select-none">
                </h1>

                <p class="text-xs sm:text-sm font-heading font-semibold tracking-[0.22em] uppercase text-[#E5C88B]/90 max-w-3xl mx-auto mb-5 leading-relaxed">
                    ${meta.subtitle || 'A NEW ERA OF K-BEAUTY.'}
                </p>

                ${meta.locationBadge ? `
                    <a href="${meta.locationUrl || 'https://www.google.com/maps/dir/?api=1&destination=1428+W+Hebron+Pkwy,+Suite+120,+Carrollton,+TX+75010'}" target="_blank" rel="noopener noreferrer" title="Get Directions on Google Maps" class="inline-flex flex-col items-center justify-center gap-1 px-3 sm:px-6 py-2.5 rounded-2xl sm:rounded-full bg-[#191D21]/90 hover:bg-[#232930] border border-[#AA987C]/45 hover:border-[#E5C88B] shadow-lg transition-all duration-300 group max-w-full">
                        <span class="inline-flex items-center gap-1.5 text-[9.5px] sm:text-[10px] font-heading font-bold uppercase tracking-[0.26em] text-[#E5C88B]">
                            <i data-lucide="map-pin" class="w-3.5 h-3.5 shrink-0"></i>
                            <span>${meta.locationLabel || 'NEW ADDRESS'}</span>
                        </span>
                        <span class="inline-flex items-center justify-center gap-1 text-[9px] sm:text-[11px] font-heading font-semibold uppercase tracking-[0.02em] sm:tracking-[0.18em] whitespace-nowrap text-[#F1E4C9] group-hover:text-white leading-snug">
                            <span>${meta.locationBadge}</span>
                            <i data-lucide="arrow-up-right" class="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E5C88B]/80 group-hover:text-[#E5C88B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"></i>
                        </span>
                    </a>
                ` : ''}
            </div>

            <!-- Hero Banner Image (Official Korean Couple Photo) -->
            <div class="mb-6 max-w-4xl mx-auto rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.65)] border border-[#E5C88B]/35 animate-on-scroll fade-up delay-100 bg-[#15181C]">
                <img src="${meta.heroImage}?v=1" alt="${meta.title || 'New Year New Space New Glow'}" class="w-full h-auto block object-cover">
            </div>

            <!-- Korean New Year Glossary Pill & Editorial Copy -->
            <div class="max-w-2xl mx-auto mb-14 animate-on-scroll fade-up delay-200 space-y-5">
                ${meta.glossaryNote ? `
                    <p class="inline-block px-4 py-1.5 rounded-full bg-white/[0.06] border border-[#AA987C]/30 font-serif italic text-xs sm:text-sm text-[#EEDBB3] tracking-wide">
                        ${meta.glossaryNote}
                    </p>
                ` : ''}
                <p class="font-serif italic text-sm sm:text-base md:text-lg text-white/85 leading-relaxed">
                    ${meta.heroText}
                </p>
                <div class="pt-2">
                    <a href="${meta.bookingUrl}" target="_blank" class="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#EBD6A8] via-[#CFAF75] to-[#AA8B52] hover:brightness-110 text-[#131619] text-xs font-heading font-bold uppercase tracking-[0.18em] shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5">
                        <span>${meta.heroCtaText || 'BOOK YOUR 2027 SUA GLOW-UP'}</span>
                        <i data-lucide="arrow-right" class="w-3.5 h-3.5 shrink-0"></i>
                    </a>
                </div>
            </div>

            <!-- Program View -->
            <div id="specials-program-view" class="space-y-10">

                <!-- Section Header -->
                <div class="mb-8 text-center animate-on-scroll fade-up">
                    <div class="mb-3 flex justify-center">
                        ${champagneDivider('max-w-[200px] sm:max-w-[260px]')}
                    </div>
                    <h2 class="heading-wide text-2xl sm:text-3xl text-white tracking-[0.22em] uppercase font-bold mb-1.5">
                        ${meta.sectionTitle || 'NEW CLINIC GLOW EXCLUSIVES'}
                    </h2>
                    <p class="font-serif italic text-xs sm:text-sm text-[#E5C88B]">
                        ${meta.sectionSubtitle || 'Three skin experiences. One beautiful new beginning.'}
                    </p>
                </div>

                <!-- The 3 January Offer Cards -->
                <div class="space-y-6">
                    ${januaryCardsHTML}
                </div>

                <!-- Disclaimer & Bottom Pillars -->
                <div class="pt-8 text-center space-y-4 animate-on-scroll fade-up">
                    <p class="text-sm sm:text-base font-serif italic text-[#F0DEC0] tracking-wide">
                        ${meta.validThrough || 'Offers valid through January 31, 2027'}
                    </p>
                    <div class="flex justify-center py-1">
                        ${champagneDivider('max-w-[220px] sm:max-w-xs')}
                    </div>
                    <p class="text-[10px] sm:text-xs uppercase tracking-[0.22em] font-medium text-white/60">
                        ${meta.footerPillars || 'KOREAN-FOUNDED  •  PHYSICIAN-GUIDED  •  1428 W HEBRON PKWY, STE 120 · CARROLLTON, TX'}
                    </p>
                    <p class="text-[10px] text-white/40 italic max-w-xl mx-auto pt-2">
                        ${meta.terms}
                    </p>
                </div>
            </div>

        </div>
    </section>
    `;
}

/**
 * December Specials Renderer (The SUA Glow December Edit - Seoul Much Glow)
 * Luxury Holiday Edition: Snow-champagne hero showcasing the evergreen, crimson,
 * and gold "SEOUL MUCH GLOW" title emblem, flowing into a deep evergreen pine
 * holiday night with satin crimson & champagne-gold luxury offer cards.
 */
function renderDecemberSpecials(config) {
    const { meta, featuredSteps } = config;

    const goldHollyDivider = (maxWidthClass = 'max-w-xs sm:max-w-sm', iconClass = 'w-7 h-7 sm:w-8 sm:h-8') => `
        <div class="flex items-center justify-center gap-4 w-full ${maxWidthClass} mx-auto">
            <span class="block flex-1" style="height: 1.5px; background: linear-gradient(90deg, transparent 0%, rgba(200, 160, 85, 0.55) 40%, #F0D28A 100%);"></span>
            <img src="assets/gold-holly-divider.svg?v=2" alt="" aria-hidden="true" class="${iconClass} shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(200,160,85,0.4)]">
            <span class="block flex-1" style="height: 1.5px; background: linear-gradient(270deg, transparent 0%, rgba(200, 160, 85, 0.55) 40%, #F0D28A 100%);"></span>
        </div>
    `;

    const decemberCardsHTML = featuredSteps.map((stepItem, index) => {
        const delayClass = `delay-${(index + 1) * 100}`;
        const tagsHTML = stepItem.tags ? stepItem.tags.map(tag =>
            `<span class="text-[9.5px] sm:text-[10px] uppercase tracking-wider font-semibold px-3 py-1.5 bg-[#E9F0EB] text-[#133320] rounded-full border border-[#C7D9CC]">${tag}</span>`
        ).join(' ') : '';

        const stepItemsHTML = stepItem.stepItems && stepItem.stepItems.length ? `
            <div class="mt-5 pt-4 border-t border-[#DFD2BE]">
                <span class="text-[10.5px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#0E2A1A] block mb-3">
                    ${stepItem.stepsTitle || 'EXPERIENCE BREAKDOWN'}
                </span>
                <div class="space-y-2.5">
                    ${stepItem.stepItems.map(s => `
                        <div class="flex items-start gap-3 bg-white/75 border border-[#E5D9C7] rounded-xl px-3.5 py-2.5">
                            <span class="font-heading text-[11px] font-extrabold tracking-widest text-[#E8D2A6] bg-[#0E2A1A] rounded-lg px-2 py-1 shrink-0 leading-none mt-0.5">${s.num}</span>
                            <div class="text-left">
                                <span class="font-heading text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0E2A1A] block">${s.title}</span>
                                <span class="font-body text-xs text-[#3C423E]/90 leading-relaxed font-light block mt-0.5">${s.detail}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : '';

        const glowGoalsHTML = stepItem.glowGoals && stepItem.glowGoals.length ? `
            <div class="mt-5 pt-4 border-t border-[#DFD2BE]">
                <span class="text-[10.5px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#0E2A1A] block mb-3">
                    ${stepItem.goalsTitle || 'CHOOSE YOUR GLOW GOAL'}
                </span>
                <div class="space-y-2.5">
                    ${stepItem.glowGoals.map(g => `
                        <div class="bg-white/80 border border-[#E3D5BF] rounded-xl px-4 py-3 shadow-xs">
                            <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
                                <span class="font-heading text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#9E1821]">${g.question}</span>
                                <span class="font-heading text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0E2A1A] text-[#EBD7B0]">$399</span>
                            </div>
                            <p class="font-heading text-xs sm:text-sm font-bold text-[#0E2A1A] leading-snug">${g.treatments}</p>
                            <p class="font-body text-[11px] sm:text-xs text-[#3C423E]/85 font-light mt-1">${g.method}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : '';

        const facialMenuHTML = stepItem.facialTiers && stepItem.facialTiers.length ? `
            <div class="mt-5 pt-4 border-t border-[#DFD2BE] space-y-4">
                <div>
                    <span class="text-[10.5px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#0E2A1A] block mb-3">
                        ${stepItem.tiersTitle || 'SIGNATURE FACIALS MENU'}
                    </span>
                    <div class="space-y-2.5">
                        ${stepItem.facialTiers.map(t => t.featured ? `
                            <div class="rounded-xl px-4 py-3.5 border border-[#C8A055] shadow-sm flex items-center justify-between gap-3" style="background: linear-gradient(135deg, #0E2A1A 0%, #153924 100%);">
                                <div class="text-left">
                                    <span class="inline-block text-[9px] font-heading font-bold uppercase tracking-[0.2em] text-[#EBD7B0] mb-0.5">Featured Total Ritual</span>
                                    <span class="font-heading text-xs sm:text-sm font-bold text-white block leading-snug">${t.name}</span>
                                    <span class="font-body text-[11px] text-[#E6D6B8]/90 font-light block mt-0.5">${t.meta}</span>
                                </div>
                                <span class="font-body text-lg sm:text-xl font-extrabold text-[#F3D99C] shrink-0 pl-3 border-l border-[#C8A055]/40">${t.price}</span>
                            </div>
                        ` : `
                            <div class="bg-white/80 border border-[#E3D5BF] rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                                <div class="text-left">
                                    <span class="font-heading text-xs sm:text-sm font-bold text-[#0E2A1A] block leading-snug">${t.name}</span>
                                    <span class="font-body text-[11px] text-[#3C423E]/80 font-light block mt-0.5">${t.meta}</span>
                                </div>
                                <span class="font-body text-base sm:text-lg font-extrabold text-[#0E2A1A] shrink-0 pl-3 border-l border-[#DFD2BE]">${t.price}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                ${stepItem.facialAddOns && stepItem.facialAddOns.length ? `
                    <div class="pt-3 border-t border-[#DFD2BE]/80">
                        <span class="text-[10.5px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#9E1821] block mb-2.5">
                            ${stepItem.addOnsTitle || 'OPTIONAL ADD-ONS'}
                        </span>
                        <div class="space-y-2">
                            ${stepItem.facialAddOns.map(a => `
                                <div class="bg-white/70 border border-[#E5D9C7] rounded-xl px-3.5 py-2.5">
                                    <div class="flex items-center justify-between gap-2 mb-0.5">
                                        <span class="font-heading text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0E2A1A]">${a.name}</span>
                                        <span class="font-heading text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-[#0E2A1A] text-[#EBD7B0] shrink-0">${a.price}</span>
                                    </div>
                                    <p class="font-body text-[11px] sm:text-xs text-[#3C423E]/85 font-light leading-relaxed">${a.items}</p>
                                    ${a.note ? `<p class="font-serif italic text-[11px] text-[#9E1821] mt-0.5">${a.note}</p>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        ` : '';

        return `
            <div class="rounded-[28px] border border-[#D8C7AB]/80 hover:border-[#C8A055] p-6 sm:p-8 md:p-10 shadow-[0_22px_55px_rgba(3,12,7,0.55)] hover:shadow-[0_28px_68px_rgba(3,12,7,0.72)] transition-all duration-500 group animate-on-scroll fade-up ${delayClass}" style="background: linear-gradient(145deg, #FCF9F4 0%, #F6EFE3 48%, #ECE1CE 100%); color: #0E2A1A;">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

                    <!-- Left Column: 4:3 Photo + Champagne Holiday Price Box + Satin Crimson Book Button -->
                    <div class="lg:col-span-5 flex flex-col justify-between">
                        <div class="space-y-4">
                            <!-- Framed Promo Image (4:3 Ratio) -->
                            <div class="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#C8A055]/35 shadow-sm bg-white">
                                <img src="${stepItem.image}?v=2" alt="${stepItem.title}" class="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-700">
                            </div>

                            <!-- Price Box -->
                            <div class="border border-[#D9C7A9] rounded-2xl p-4 sm:p-5 text-center shadow-xs" style="background: linear-gradient(145deg, #FFFFFF 0%, #F9F3E9 52%, #EFE2CD 100%);">
                                <span class="font-body text-3xl sm:text-4xl font-extrabold tracking-tight block leading-none text-[#0E2A1A]">
                                    ${stepItem.price}
                                </span>
                                ${stepItem.priceDetail ? `
                                    <span class="block text-[10px] sm:text-[11px] font-bold text-[#9E1821] uppercase tracking-wider mt-2">
                                        ${stepItem.priceDetail}
                                    </span>
                                ` : ''}
                            </div>
                        </div>

                        <!-- Satin Crimson Holiday CTA Button -->
                        <div class="pt-5 mt-auto">
                            <a href="${stepItem.bookingUrl}" target="_blank" class="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 sm:py-4 rounded-full text-white border border-[#E5C687]/40 text-[11px] sm:text-xs font-semibold uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 hover:brightness-110 text-center leading-none" style="background: linear-gradient(135deg, #9E1821 0%, #B81F29 52%, #86121A 100%);">
                                <span>${stepItem.ctaText || 'Book Your Treatment'}</span>
                                <i data-lucide="arrow-right" class="w-3.5 h-3.5 text-[#F1DBA8] shrink-0"></i>
                            </a>
                        </div>
                    </div>

                    <!-- Right Column: Category + Title + Subtitle + Hook + Description + Structured Details + Tags -->
                    <div class="lg:col-span-7 flex flex-col justify-between py-1 space-y-6 text-left">
                        <div>
                            <span class="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#9E1821] block mb-2">
                                ${stepItem.badge}
                            </span>
                            <h3 class="heading-wide text-2xl sm:text-3xl lg:text-[32px] text-[#0E2A1A] font-bold tracking-wide mb-1.5 leading-tight">
                                ${stepItem.title}
                            </h3>
                            <p class="font-heading text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#6B573C] mb-3">
                                ${stepItem.subtitle}
                            </p>
                            ${stepItem.hook ? `
                                <p class="font-serif italic text-sm sm:text-base font-medium text-[#9E1821] tracking-wide mb-3.5">
                                    ${stepItem.hook}
                                </p>
                            ` : ''}
                            <p class="font-body text-xs sm:text-sm md:text-[15px] text-[#353B37]/90 leading-relaxed font-light">
                                ${stepItem.description}
                            </p>

                            ${stepItemsHTML}
                            ${glowGoalsHTML}
                            ${facialMenuHTML}
                        </div>

                        <!-- Benefits Tags Grid -->
                        <div class="flex flex-wrap gap-2 sm:gap-2.5 pt-4 border-t border-[#DFD2BE]">
                            ${tagsHTML}
                        </div>
                    </div>

                </div>
            </div>
        `;
    }).join(`
        <div class="py-2 flex justify-center animate-on-scroll fade-up">
            ${goldHollyDivider('max-w-xs sm:max-w-md', 'w-7 h-7')}
        </div>
    `);

    return `
    <!-- December Unified Holiday Showcase (Snow-Champagne Header → Atmospheric Fade Behind Hero Photo → Deep Evergreen Night) -->
    <section id="promotions-hero" data-nav-theme="light" class="text-white relative overflow-hidden bg-[#07140D]">

        <!-- ZONE 1: Frosted Winter Sage-Pine Twilight Header (Darkened for Visible Falling Snow + Luminous Halo Behind Logo) -->
        <div class="pt-10 pb-8 md:pt-14 md:pb-12 relative" style="background: linear-gradient(180deg, #B5C1B8 0%, #8FA195 52%, #687E70 100%); color: #0E2A1A;">
            <!-- Soft Champagne-Snow Lantern Halo Behind Title Emblem for Crisp Logo Contrast -->
            <div class="pointer-events-none absolute inset-0" style="background: radial-gradient(ellipse 62% 60% at 50% 46%, rgba(252, 248, 240, 0.88) 0%, rgba(245, 238, 226, 0.52) 42%, rgba(245, 238, 226, 0) 76%);"></div>
            <!-- Delicate Holiday Gold Ambient Accent -->
            <div class="pointer-events-none absolute -top-20 left-1/4 w-[420px] h-[420px] rounded-full bg-[#C8A055]/14 blur-[110px]"></div>
            <div class="holiday-sparkles-dark pointer-events-none absolute inset-0 opacity-45"></div>
            <canvas class="holiday-snow-canvas pointer-events-none absolute inset-0 w-full h-full z-[2]" data-snow-tone="twilight" data-snow-density="44" aria-hidden="true"></canvas>

            <div class="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 relative z-10 text-center">
                <div class="animate-on-scroll fade-up">
                    <!-- Campaign Eyebrow -->
                    <div class="inline-flex items-center gap-2.5 mb-4">
                        <span class="w-1.5 h-1.5 rounded-full bg-[#9E1821]"></span>
                        <span class="text-[10.5px] sm:text-xs font-heading font-bold uppercase tracking-[0.32em] text-[#0E2A1A]">
                            ${meta.campaignLabel || 'THE SUA GLOW DECEMBER EDIT'}
                        </span>
                        <span class="w-1.5 h-1.5 rounded-full bg-[#9E1821]"></span>
                    </div>

                    <!-- Bespoke Holiday Title Graphic (SEOUL MUCH GLOW) -->
                    <div class="mb-4 sm:mb-5 flex justify-center px-2">
                        ${meta.titleImage ? `
                            <img src="${meta.titleImage}?v=1" alt="${meta.title || 'SEOUL MUCH GLOW'}" class="h-24 sm:h-32 md:h-40 lg:h-48 w-auto max-w-[92vw] sm:max-w-xl md:max-w-2xl mx-auto object-contain drop-shadow-[0_6px_18px_rgba(14,42,26,0.12)]">
                            <h1 class="sr-only">${meta.title || 'SEOUL MUCH GLOW'}</h1>
                        ` : `
                            <h1 class="heading-wide text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-[0.14em] text-[#0E2A1A]">${meta.title || 'SEOUL MUCH GLOW'}</h1>
                        `}
                    </div>

                    <!-- Subtitle & Glossary -->
                    <p class="text-xs sm:text-sm md:text-base font-heading font-bold tracking-[0.28em] uppercase text-[#0B2416] mb-3 drop-shadow-[0_1px_8px_rgba(255,255,255,0.6)]">
                        ${meta.subtitle || 'COLD OUTSIDE. CHOK-CHOK INSIDE.'}
                    </p>

                    ${meta.glossaryNote ? `
                        <p class="inline-block px-4 py-1.5 rounded-full bg-white/85 border border-[#0E2A1A]/15 font-serif italic text-xs sm:text-sm text-[#3F3322] tracking-wide shadow-xs backdrop-blur-xs">
                            ${meta.glossaryNote}
                        </p>
                    ` : ''}
                </div>
            </div>
        </div>

        <!-- ZONE 2: Hero Photo Stage — Seamless Responsive Gradient Bridge (Frosted Pine #687E70 → Deep Evergreen #0E2619) -->
        <div class="relative py-4 md:py-6" style="background: linear-gradient(180deg, #687E70 0%, #486152 28%, #254332 64%, #0E2619 100%);">
            <!-- Soft Champagne Halo Behind Photo -->
            <div class="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] max-w-4xl h-[85%] rounded-full bg-[#E5C687]/18 blur-[95px]"></div>
            <canvas class="holiday-snow-canvas pointer-events-none absolute inset-0 w-full h-full z-[2]" data-snow-tone="dark" data-snow-density="36" aria-hidden="true"></canvas>

            <div class="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
                <div class="max-w-4xl mx-auto rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_26px_65px_rgba(4,16,9,0.52)] border-2 border-[#C8A055]/55 animate-on-scroll fade-up delay-100 bg-[#0E2619]">
                    <img src="${meta.heroImage}?v=2" alt="${meta.title || 'Seoul Much Glow'}" class="w-full h-auto block object-cover">
                </div>
            </div>
        </div>

        <!-- ZONE 3: Deep Evergreen Holiday Night & Offer Cards -->
        <div class="pt-8 pb-16 md:pt-10 md:pb-24 relative" data-nav-theme="dark" style="background: linear-gradient(180deg, #0E2619 0%, #133121 28%, #0B1E14 68%, #07140D 100%);">

            <!-- Subtle Twinkling Holiday Snow & Champagne Starlight -->
            <div class="holiday-sparkles-dark pointer-events-none absolute inset-0 z-0 opacity-65"></div>
            <canvas class="holiday-snow-canvas pointer-events-none absolute inset-0 w-full h-full z-[2]" data-snow-tone="dark" data-snow-density="70" aria-hidden="true"></canvas>

            <!-- Interactive Mouse-Responsive Holiday Champagne & Crimson Spotlight Glow -->
            <div id="promo-interactive-glow" class="pointer-events-none absolute inset-0 z-0 transition-opacity duration-700 ease-out"
                 style="background: radial-gradient(850px circle at var(--mouse-x, 50%) var(--mouse-y, 28%), rgba(200, 160, 85, 0.14) 0%, rgba(158, 24, 33, 0.08) 42%, transparent 72%);">
            </div>

            <!-- Ambient Holiday Bokeh Orbs (Evergreen Gold + Velvet Crimson) -->
            <div class="pointer-events-none absolute top-16 -left-40 w-[580px] h-[580px] rounded-full bg-[#C8A055]/10 blur-[160px] animate-pulse" style="animation-duration: 9s;"></div>
            <div class="pointer-events-none absolute top-1/2 -right-40 w-[540px] h-[540px] rounded-full bg-[#9E1821]/14 blur-[170px] animate-pulse" style="animation-duration: 11s;"></div>
            <div class="pointer-events-none absolute bottom-16 left-1/3 w-[480px] h-[480px] rounded-full bg-[#C8A055]/8 blur-[150px]"></div>

            <div class="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 relative z-10 text-center">

                <!-- Hero Editorial Holiday Message -->
                <div class="max-w-2xl mx-auto mb-14 animate-on-scroll fade-up delay-200">
                    <p class="font-serif italic text-sm sm:text-base md:text-lg text-[#F4ECE0]/90 leading-relaxed">
                        ${meta.heroText}
                    </p>
                </div>

                <!-- Program View -->
                <div id="specials-program-view" class="space-y-10">

                    <!-- Section Header -->
                    <div class="mb-8 text-center animate-on-scroll fade-up">
                        <div class="mb-2.5 flex justify-center">
                            ${goldHollyDivider('max-w-[200px] sm:max-w-[260px]', 'w-8 h-8')}
                        </div>
                        <h2 class="heading-wide text-2xl sm:text-3xl text-white tracking-[0.22em] uppercase font-bold mb-1.5">
                            ${meta.sectionTitle || 'HOLIDAY GLOW EXCLUSIVES'}
                        </h2>
                        <p class="font-serif italic text-xs sm:text-sm text-[#E5C88B]">
                            ${meta.sectionSubtitle || 'Your season of K-Beauty love starts here.'}
                        </p>
                    </div>

                    <!-- The 3 December Offer Cards -->
                    <div class="space-y-6">
                        ${decemberCardsHTML}
                    </div>

                    <!-- Disclaimer & Bottom Pillars -->
                    <div class="pt-8 text-center space-y-4 animate-on-scroll fade-up">
                        <p class="text-sm sm:text-base font-serif italic text-[#F0DEC0] tracking-wide">
                            ${meta.validThrough || 'Offers valid through December 31, 2026'}
                        </p>
                        <div class="flex justify-center py-1">
                            ${goldHollyDivider('max-w-[220px] sm:max-w-xs', 'w-7 h-7')}
                        </div>
                        <p class="text-[10px] sm:text-xs uppercase tracking-[0.25em] font-medium text-white/60">
                            ${meta.footerPillars || 'KOREAN-FOUNDED  •  PHYSICIAN-GUIDED  •  CARROLLTON, TX'}
                        </p>
                        <p class="text-[10px] text-white/40 italic max-w-xl mx-auto pt-2">
                            ${meta.terms}
                        </p>
                    </div>
                </div>

            </div>
        </div>
    </section>
    `;
}

/**
 * November Specials Renderer (The SUA Glow November Edit - Chingu Friendsgiving)
 * Dedicated streamlined flow without tab switcher, featuring bottom download button.
 */
function renderNovemberSpecials(config) {
    const { meta, featuredSteps, brandPillars } = config;

    const novemberCardsHTML = featuredSteps.map((stepItem, index) => {
        const delayClass = `delay-${(index + 1) * 100}`;
        const tagsHTML = stepItem.tags ? stepItem.tags.map(tag => 
            `<span class="text-[9.5px] sm:text-[10px] uppercase tracking-wider font-semibold px-3 py-1.5 bg-[#EFE3D5] text-[#5A5046] rounded-full border border-[#DFD3C5]">${tag}</span>`
        ).join(' ') : '';

        return `
            <div class="rounded-[28px] border border-[#E5D7C9] hover:border-warm-gold/60 p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.35)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] transition-all duration-500 group animate-on-scroll fade-up ${delayClass}" style="background: linear-gradient(145deg, #FCF8F3 0%, #F5ECE3 42%, #E6D5C3 100%);">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                    
                    <!-- Left Column: 4:3 Photo + Price Box (top-aligned directly underneath) + Book Button -->
                    <div class="lg:col-span-5 flex flex-col justify-between">
                        <!-- Top Block: 4:3 Framed Photo + Price Box right below -->
                        <div class="space-y-4">
                            <!-- Framed Promo Image (4:3 Ratio) -->
                            <div class="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-black/5 shadow-sm bg-white">
                                <img src="${stepItem.image}?v=131" alt="${stepItem.title}" class="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-700">
                            </div>

                            <!-- Price Box (Cream Box with Dimensional Black/Gray Gradient Price Text) -->
                            <div class="border border-[#DFCFC0] rounded-2xl p-4 sm:p-5 text-center shadow-xs" style="background: linear-gradient(145deg, #F9F3EC 0%, #EFE3D5 50%, #E5D5C4 100%);">
                                <span class="font-body text-3xl sm:text-4xl font-extrabold tracking-tight block leading-none price-text-gradient">
                                    ${stepItem.price}
                                </span>
                                ${stepItem.priceDetail ? `
                                    <span class="block text-[10px] sm:text-[11px] font-bold text-[#8C4538] uppercase tracking-wider mt-2">
                                        ${stepItem.priceDetail}
                                    </span>
                                ` : ''}
                            </div>
                        </div>

                        <!-- CTA Button: Pill Button matching Friendsgiving Logo Color & Balanced Equal Padding -->
                        <div class="pt-5 mt-auto">
                            <a href="${stepItem.bookingUrl}" target="_blank" class="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 sm:py-4 rounded-full bg-[#964E40] hover:bg-[#803F33] text-white text-[11px] sm:text-xs font-semibold uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 text-center leading-none">
                                <span>${stepItem.ctaText || 'Book Your Treatment'}</span>
                                <i data-lucide="arrow-right" class="w-3.5 h-3.5 shrink-0"></i>
                            </a>
                        </div>
                    </div>

                    <!-- Right Column: Category + Title + Subtitle + Description + Tags -->
                    <div class="lg:col-span-7 flex flex-col justify-between py-1 space-y-6 text-left">
                        <div>
                            <span class="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#8C4538] block mb-2">
                                ${stepItem.badge}
                            </span>
                            <h3 class="heading-wide text-2xl sm:text-3xl lg:text-4xl text-[#1B1E21] font-bold tracking-wide mb-1 leading-tight">
                                ${stepItem.title}
                            </h3>
                            <p class="font-serif italic text-xs sm:text-sm font-semibold text-[#8C4538] tracking-wide mb-4">
                                ${stepItem.subtitle}
                            </p>
                            <p class="font-body text-xs sm:text-sm md:text-base text-[#404345]/90 leading-relaxed font-light">
                                ${stepItem.description}
                            </p>

                            ${stepItem.features && stepItem.features.length ? `
                                <div class="mt-4 pt-3.5 border-t border-[#E5D7C9]/60">
                                    <span class="text-[10.5px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#8C4538] block mb-2">
                                        ${stepItem.featuresTitle || 'PERSONALIZED FACIAL SCULPTING — CHOOSE ONE:'}
                                    </span>
                                    <ul class="space-y-1.5 text-xs sm:text-sm text-[#404345]/90 font-light">
                                        ${stepItem.features.map(f => `
                                            <li class="flex items-center gap-2">
                                                <i data-lucide="check" class="w-3.5 h-3.5 text-[#8C4538] shrink-0"></i>
                                                <span>${f}</span>
                                            </li>
                                        `).join('')}
                                    </ul>
                                </div>
                            ` : ''}
                        </div>

                        <!-- Tags Grid -->
                        <div class="flex flex-wrap gap-2 sm:gap-2.5 pt-4 border-t border-[#E5D7C9]/60">
                            ${tagsHTML}
                        </div>
                    </div>

                </div>
            </div>
        `;
    }).join('');

    return `
    <!-- November Chingu Friendsgiving Campaign Showcase -->
    <section id="promotions-hero" data-nav-theme="dark" class="py-12 md:py-20 text-white relative overflow-hidden" style="background: linear-gradient(180deg, #0A0C0E 0%, #16191D 160px, #0E1013 45%, #060709 100%);">
        
        <!-- Smooth Black Fade at Top (Melts into Nav & Eliminates Seam) -->
        <div class="pointer-events-none absolute inset-x-0 top-0 h-48 md:h-72 bg-gradient-to-b from-[#0A0C0E] via-[#0A0C0E]/80 to-transparent z-10"></div>

        <!-- Interactive Mouse-Responsive Spotlight Glow (Low-key Luxury Ambient Effect) -->
        <div id="promo-interactive-glow" class="pointer-events-none absolute inset-0 z-0 transition-opacity duration-700 ease-out" 
             style="background: radial-gradient(850px circle at var(--mouse-x, 50%) var(--mouse-y, 30%), rgba(170, 152, 124, 0.09) 0%, rgba(150, 78, 64, 0.04) 40%, transparent 72%);">
        </div>

        <!-- Ambient Graded Halo Behind Friendsgiving Header (Lowered so it blooms smoothly under the black fade) -->
        <div class="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[620px] bg-[radial-gradient(ellipse_80%_50%_at_50%_20%,rgba(170,152,124,0.12)_0%,rgba(150,78,64,0.05)_45%,transparent_75%)]"></div>

        <!-- Ambient Floating Graded Orbs (Gentle breathing keyframes) -->
        <div class="pointer-events-none absolute top-1/4 -left-40 w-[600px] h-[600px] rounded-full bg-warm-gold/5 blur-[170px] animate-pulse" style="animation-duration: 9s;"></div>
        <div class="pointer-events-none absolute bottom-1/4 -right-40 w-[550px] h-[550px] rounded-full bg-[#964E40]/6 blur-[170px] animate-pulse" style="animation-duration: 11s;"></div>

        <div class="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 relative z-10 text-center">

            <!-- Header Title -->
            <div class="mb-8 animate-on-scroll fade-up">
                <span class="text-[11px] sm:text-xs font-bold uppercase tracking-[0.35em] text-warm-gold block mb-3">
                    ${meta.campaignLabel || 'THE SUA GLOW NOVEMBER EDIT'}
                </span>
                
                <!-- Stylized Chingu Friendsgiving Logo (Clean, no glow) -->
                <div class="mb-3 sm:mb-4 flex justify-center px-2">
                    <img src="${meta.pillImage || meta.logo || 'assets/chingu-friendsgiving-logo.png'}" alt="Chingu Friendsgiving" class="h-24 sm:h-32 md:h-40 lg:h-48 w-auto max-w-[92vw] sm:max-w-lg md:max-w-xl mx-auto object-contain">
                    <h1 class="sr-only">${meta.title || 'CHINGU FRIENDSGIVING'}</h1>
                </div>

                <p class="text-xs sm:text-sm font-medium tracking-[0.25em] uppercase text-white/70">
                    ${meta.subtitle || 'GOOD FRIENDS. GREAT SKIN. SEOUL GLOW.'}
                </p>
            </div>

            <!-- Hero Banner Image (Friendsgiving Gathering) -->
            <div class="mb-6 max-w-4xl mx-auto rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-white/10 animate-on-scroll fade-up delay-100">
                <img src="${meta.heroImage || 'assets/chingu-friendsgiving-hero.png'}?v=125" alt="Chingu Friendsgiving" class="w-full h-auto block object-cover">
            </div>

            <!-- Hero Warm Italic Message -->
            <div class="max-w-2xl mx-auto mb-14 animate-on-scroll fade-up delay-200">
                <p class="font-serif italic text-sm sm:text-base md:text-lg text-white/85 leading-relaxed">
                    ${meta.heroText || "Chingu (친구) means friend in Korean. At SUA GLOW, every client is a chingu! This November, we're celebrating our Dallas–Fort Worth friends with a little extra K-Beauty love and exclusive year-end glow offers."}
                </p>
            </div>

            <!-- Program View (Continuous single-page layout without tabs) -->
            <div id="specials-program-view" class="space-y-10">
                
                <!-- Section Header -->
                <div class="mb-8 text-center animate-on-scroll fade-up">
                    <h2 class="heading-wide text-2xl sm:text-3xl text-white tracking-[0.2em] uppercase font-bold mb-1.5">
                        ${meta.sectionTitle || 'CHINGU EXCLUSIVES'}
                    </h2>
                    <p class="font-serif italic text-xs sm:text-sm text-warm-gold/90">
                        ${meta.sectionSubtitle || 'A SUA GLOW thank you for our clients.'}
                    </p>
                </div>

                <!-- The 3 Cards -->
                <div class="space-y-8">
                    ${novemberCardsHTML}
                </div>

                <!-- Disclaimer & Bottom Pillars -->
                <div class="pt-8 text-center space-y-4 animate-on-scroll fade-up">
                    <p class="text-sm sm:text-base font-serif italic text-white/80 tracking-wide">
                        ${meta.validThrough || 'Offer is valid through 11/30/2026'}
                    </p>
                    <div class="w-24 h-px bg-white/20 mx-auto"></div>
                    <p class="text-[10px] sm:text-xs uppercase tracking-[0.25em] font-medium text-white/50">
                        ${meta.footerPillars || 'KOREAN-FOUNDED  •  PHYSICIAN-GUIDED  •  CARROLLTON, TX'}
                    </p>
                    <p class="text-[10px] text-white/30 italic max-w-xl mx-auto pt-2">
                        ${meta.terms}
                    </p>
                </div>
            </div>

        </div>
    </section>
    `;
}

/**
 * Initializes the silky, low-key interactive mouse-following background glow on the promo page.
 */
function initPromoInteractiveBackground() {
    const hero = document.getElementById('promotions-hero');
    const glow = document.getElementById('promo-interactive-glow');
    if (!hero || !glow) return;

    let targetX = hero.clientWidth / 2;
    let targetY = 320;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = null;

    // Set initial position
    glow.style.setProperty('--mouse-x', `${targetX}px`);
    glow.style.setProperty('--mouse-y', `${targetY}px`);

    function onMouseMove(e) {
        const rect = hero.getBoundingClientRect();
        targetX = e.clientX - rect.left;
        targetY = e.clientY - rect.top;
        if (!rafId) {
            rafId = requestAnimationFrame(updateGlow);
        }
    }

    function updateGlow() {
        // Silky 0.08 lerp for low-key organic floating movement
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;
        glow.style.setProperty('--mouse-x', `${currentX.toFixed(1)}px`);
        glow.style.setProperty('--mouse-y', `${currentY.toFixed(1)}px`);

        if (Math.abs(targetX - currentX) > 0.5 || Math.abs(targetY - currentY) > 0.5) {
            rafId = requestAnimationFrame(updateGlow);
        } else {
            rafId = null;
        }
    }

    hero.addEventListener('mousemove', onMouseMove, { passive: true });

    // When mouse leaves the section, smoothly drift back towards upper-center
    hero.addEventListener('mouseleave', () => {
        targetX = hero.clientWidth / 2;
        targetY = 360;
        if (!rafId) {
            rafId = requestAnimationFrame(updateGlow);
        }
    }, { passive: true });
}
window.initPromoInteractiveBackground = initPromoInteractiveBackground;

/**
 * Initializes subtle, slow-falling luxury holiday snow across all
 * `.holiday-snow-canvas` background layers (respects reduced motion).
 */
function initHolidaySnow() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const canvases = document.querySelectorAll('.holiday-snow-canvas');
    if (!canvases.length) return;

    const instances = [];

    canvases.forEach((canvas) => {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const tone = canvas.dataset.snowTone || 'dark';
        const baseCount = parseInt(canvas.dataset.snowDensity || '45', 10);
        const state = { canvas, ctx, tone, baseCount, width: 0, height: 0, flakes: [] };

        function seedFlakes() {
            const areaScale = Math.min(1.4, Math.max(0.55, (state.width * state.height) / (1280 * 900)));
            const count = Math.max(14, Math.round(state.baseCount * areaScale));
            state.flakes = [];
            for (let i = 0; i < count; i++) {
                const depth = Math.random(); // 0 = distant micro-flake, 1 = nearer soft bokeh flake
                const isChampagne = Math.random() < (state.tone === 'light' ? 0.65 : 0.22);
                state.flakes.push({
                    x: Math.random() * state.width,
                    y: Math.random() * state.height,
                    r: 0.9 + depth * 2.3,
                    vy: 0.18 + depth * 0.48,
                    vx: (Math.random() - 0.5) * 0.18,
                    swayAmp: 0.15 + Math.random() * 0.45,
                    swaySpeed: 0.004 + Math.random() * 0.008,
                    phase: Math.random() * Math.PI * 2,
                    alpha: state.tone === 'twilight'
                        ? (0.28 + depth * 0.36)
                        : state.tone === 'light'
                            ? (0.14 + depth * 0.22)
                            : (0.14 + depth * 0.34),
                    isChampagne
                });
            }
        }

        function resize() {
            const rect = canvas.parentElement.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            state.width = Math.max(1, rect.width);
            state.height = Math.max(1, rect.height);
            canvas.width = Math.round(state.width * dpr);
            canvas.height = Math.round(state.height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            seedFlakes();
        }

        resize();
        state.resize = resize;
        instances.push(state);
    });

    if (!instances.length) return;

    let resizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => instances.forEach(inst => inst.resize()), 180);
    }, { passive: true });

    let frame = 0;
    function tick() {
        if (!document.hidden) {
            frame++;
            for (let j = 0; j < instances.length; j++) {
                const { ctx, width, height, flakes, tone } = instances[j];
                ctx.clearRect(0, 0, width, height);

                for (let i = 0; i < flakes.length; i++) {
                    const f = flakes[i];
                    f.y += f.vy;
                    f.x += f.vx + Math.sin(frame * f.swaySpeed + f.phase) * f.swayAmp;

                    if (f.y > height + 6) {
                        f.y = -6;
                        f.x = Math.random() * width;
                    }
                    if (f.x > width + 8) f.x = -8;
                    else if (f.x < -8) f.x = width + 8;

                    const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.45);
                    if (tone === 'twilight') {
                        const rgb = f.isChampagne ? '255, 240, 204' : '255, 255, 255';
                        grad.addColorStop(0, `rgba(${rgb}, ${f.alpha.toFixed(3)})`);
                        grad.addColorStop(1, `rgba(${rgb}, 0)`);
                    } else if (tone === 'light') {
                        const rgb = f.isChampagne ? '194, 152, 74' : '255, 255, 255';
                        grad.addColorStop(0, `rgba(${rgb}, ${f.alpha.toFixed(3)})`);
                        grad.addColorStop(1, `rgba(${rgb}, 0)`);
                    } else {
                        const rgb = f.isChampagne ? '238, 206, 140' : '242, 248, 245';
                        grad.addColorStop(0, `rgba(${rgb}, ${f.alpha.toFixed(3)})`);
                        grad.addColorStop(1, `rgba(${rgb}, 0)`);
                    }

                    ctx.beginPath();
                    ctx.fillStyle = grad;
                    ctx.arc(f.x, f.y, f.r * 1.45, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        }
        requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
}
window.initHolidaySnow = initHolidaySnow;

/**
 * Initializes lightweight, animated New Year 2027 fireworks behind promo content
 * on all `.newyear-fireworks-canvas` layers.
 * Performance-tuned: dpr=1 buffer, ~36 FPS cap, IntersectionObserver pausing on ALL
 * zones (hero/cards/cta), pre-computed rgb() strings, 2-polyline batched spark trails,
 * tighter particle budgets, idle-frame skipping, and static fallback for reduced-motion
 * or data-saver modes.
 */
function initNewYearFireworks() {
    if (window.__nyFireworksInitialized) return;
    const canvases = document.querySelectorAll('.newyear-fireworks-canvas');
    if (!canvases.length) return;
    window.__nyFireworksInitialized = true;

    const saveData = Boolean(navigator.connection && navigator.connection.saveData);
    const reducedMotion = saveData || Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const makePal = (primary, secondary, core) => ({
        primary,
        secondary,
        core,
        pCss: `rgb(${primary[0]},${primary[1]},${primary[2]})`,
        sCss: `rgb(${secondary[0]},${secondary[1]},${secondary[2]})`,
        cCss: `rgb(${core[0]},${core[1]},${core[2]})`
    });

    // Luxury New Year 2027 coordinated 2-color palettes (dark midnight background)
    const palettes = [
        makePal([255, 232, 163], [244, 201, 107], [255, 247, 220]), // Champagne Gold & Ivory
        makePal([255, 158, 199], [244, 114, 182], [255, 224, 238]), // Rose Gold & Blush Pink
        makePal([124, 198, 255], [147, 229, 255], [224, 244, 255]), // Sapphire & Ice Cyan
        makePal([196, 165, 255], [229, 200, 139], [243, 232, 255]), // Royal Amethyst & Champagne
        makePal([110, 231, 183], [244, 208, 120], [230, 255, 245])  // Emerald Spark & Gold
    ];

    // Rich jewel-tone palettes calibrated for soft faded flair on warm porcelain cards
    const cardPalettes = [
        makePal([198, 148, 52], [166, 118, 38], [222, 178, 86]),  // Burnished Champagne Gold & Bronze
        makePal([212, 92, 138], [184, 68, 116], [232, 136, 172]), // Rose Quartz & Berry Blush
        makePal([64, 132, 214], [48, 106, 186], [110, 168, 232]), // Royal Sapphire & Slate Blue
        makePal([138, 96, 206], [186, 140, 62], [172, 136, 224]), // Amethyst Plum & Antique Gold
        makePal([42, 152, 122], [188, 142, 54], [90, 182, 154])   // Emerald Teal & Antique Gold
    ];

    const rand = (min, max) => min + Math.random() * (max - min);
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const rgba = (rgb, a) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a.toFixed(3)})`;

    const instances = [];

    canvases.forEach((canvas) => {
        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        const zone = canvas.dataset.fireworksZone || 'hero';
        const cardIndex = parseInt(canvas.dataset.fireworksIndex || '0', 10) || 0;
        const state = {
            canvas,
            ctx,
            zone,
            cardIndex,
            inView: true,
            dirty: false,
            width: 0,
            height: 0,
            rockets: [],
            particles: [],
            flashes: [],
            nextSpawnAt: 0
        };

        // Observe ALL zones (hero, cards, CTA) so off-screen canvases cost 0% CPU/GPU
        if (typeof IntersectionObserver !== 'undefined') {
            const io = new IntersectionObserver((entries) => {
                for (let i = 0; i < entries.length; i++) {
                    state.inView = entries[i].isIntersecting;
                }
            }, { rootMargin: '140px 0px' });
            io.observe(canvas.parentElement);
        }

        function drawStaticBlooms() {
            const { width: w, height: h } = state;
            if (!w || !h) return;
            ctx.clearRect(0, 0, w, h);

            if (zone === 'card') {
                const cardSpots = [
                    { x: w * 0.88, y: h * 0.18, r: 82, pal: cardPalettes[cardIndex % cardPalettes.length] },
                    { x: w * 0.14, y: h * 0.80, r: 70, pal: cardPalettes[(cardIndex + 2) % cardPalettes.length] }
                ];
                cardSpots.forEach(({ x, y, r, pal }) => {
                    const halo = ctx.createRadialGradient(x, y, 0, x, y, r);
                    halo.addColorStop(0, rgba(pal.core, 0.14));
                    halo.addColorStop(0.5, rgba(pal.primary, 0.06));
                    halo.addColorStop(1, rgba(pal.primary, 0));
                    ctx.fillStyle = halo;
                    ctx.beginPath();
                    ctx.arc(x, y, r, 0, Math.PI * 2);
                    ctx.fill();

                    const rays = 20;
                    for (let i = 0; i < rays; i++) {
                        const angle = (Math.PI * 2 * i) / rays + rand(-0.05, 0.05);
                        const len = r * rand(0.52, 0.92);
                        ctx.strokeStyle = rgba(i % 2 === 0 ? pal.primary : pal.secondary, 0.20);
                        ctx.lineWidth = 1.4;
                        ctx.beginPath();
                        ctx.moveTo(x + Math.cos(angle) * 6, y + Math.sin(angle) * 6);
                        ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
                        ctx.stroke();

                        ctx.fillStyle = pal.pCss;
                        ctx.globalAlpha = 0.24;
                        ctx.beginPath();
                        ctx.arc(x + Math.cos(angle) * len, y + Math.sin(angle) * len, 1.8, 0, Math.PI * 2);
                        ctx.fill();
                    }
                    ctx.globalAlpha = 1;
                });
                return;
            }

            const spots = zone === 'cta'
                ? [
                    { x: w * 0.16, y: h * 0.34, r: 78, pal: palettes[0] },
                    { x: w * 0.84, y: h * 0.42, r: 86, pal: palettes[2] }
                ]
                : [
                    { x: w * 0.14, y: Math.min(h * 0.09, 230), r: 110, pal: palettes[0] },
                    { x: w * 0.86, y: Math.min(h * 0.07, 190), r: 105, pal: palettes[1] },
                    { x: w * 0.10, y: h * 0.32, r: 90, pal: palettes[2] },
                    { x: w * 0.90, y: h * 0.48, r: 98, pal: palettes[3] },
                    { x: w * 0.11, y: h * 0.70, r: 92, pal: palettes[4] },
                    { x: w * 0.89, y: h * 0.82, r: 96, pal: palettes[0] }
                ];

            spots.forEach(({ x, y, r, pal }) => {
                const halo = ctx.createRadialGradient(x, y, 0, x, y, r);
                halo.addColorStop(0, rgba(pal.core, 0.22));
                halo.addColorStop(0.45, rgba(pal.primary, 0.09));
                halo.addColorStop(1, rgba(pal.primary, 0));
                ctx.fillStyle = halo;
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();

                const rays = 26;
                for (let i = 0; i < rays; i++) {
                    const angle = (Math.PI * 2 * i) / rays + rand(-0.04, 0.04);
                    const len = r * rand(0.55, 0.95);
                    ctx.strokeStyle = rgba(i % 2 === 0 ? pal.primary : pal.secondary, 0.28);
                    ctx.lineWidth = 1.4;
                    ctx.beginPath();
                    ctx.moveTo(x + Math.cos(angle) * 8, y + Math.sin(angle) * 8);
                    ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
                    ctx.stroke();

                    ctx.fillStyle = pal.cCss;
                    ctx.globalAlpha = 0.48;
                    ctx.beginPath();
                    ctx.arc(x + Math.cos(angle) * len, y + Math.sin(angle) * len, 1.8, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.globalAlpha = 1;
            });
        }

        function resize() {
            const rect = canvas.parentElement.getBoundingClientRect();
            const w = Math.max(1, Math.round(rect.width));
            const h = Math.max(1, Math.round(rect.height));
            if (w === state.width && h === state.height) return;
            state.width = w;
            state.height = h;
            // Cap at dpr=1 for 4× lower GPU buffer memory & pixel fill cost
            canvas.width = w;
            canvas.height = h;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            if (reducedMotion) drawStaticBlooms();
        }

        resize();
        if (typeof ResizeObserver !== 'undefined') {
            const ro = new ResizeObserver(resize);
            ro.observe(canvas.parentElement);
        }
        window.addEventListener('resize', resize, { passive: true });

        instances.push(state);
    });

    if (reducedMotion) return;

    // Immediate welcoming bursts on load so celebration appears right away
    const nowInit = performance.now();
    instances.forEach((s) => {
        if (s.zone === 'hero') {
            burstForState(s, s.width * 0.18, Math.min(s.height * 0.085, 250), palettes[0], 'double');
            burstForState(s, s.width * 0.82, Math.min(s.height * 0.095, 280), palettes[1], 'peony');
            s.scheduledInitial = [
                { at: nowInit + 450, band: 'sky', pal: palettes[2] },
                { at: nowInit + 1050, band: 'left', pal: palettes[3] },
                { at: nowInit + 1650, band: 'right', pal: palettes[4] }
            ];
            s.nextSpawnAt = nowInit + 2250;
        } else if (s.zone === 'card') {
            const palA = cardPalettes[s.cardIndex % cardPalettes.length];
            const palB = cardPalettes[(s.cardIndex + 2) % cardPalettes.length];
            burstForState(s, s.width * 0.86, s.height * 0.22, palA, s.cardIndex % 2 === 0 ? 'double' : 'peony');
            s.scheduledInitial = [
                { at: nowInit + 400 + s.cardIndex * 500, band: 'right', pal: palB }
            ];
            s.nextSpawnAt = nowInit + 2400 + s.cardIndex * 450;
        } else {
            burstForState(s, s.width * 0.18, s.height * 0.36, palettes[0], 'willow');
            s.scheduledInitial = [
                { at: nowInit + 800, band: 'right', pal: palettes[1] }
            ];
            s.nextSpawnAt = nowInit + 2800;
        }
    });

    function launchForState(s, band, pal) {
        const w = s.width;
        const h = s.height;
        if (!w || !h) return;
        const isCard = s.zone === 'card';
        const maxBursts = isCard ? 2 : (s.zone === 'cta' ? 2 : 4);
        const maxParticles = isCard ? 105 : (s.zone === 'cta' ? 140 : 280);
        if (s.rockets.length >= maxBursts || s.particles.length >= maxParticles) return;

        const isWide = w >= 900;
        let tx, ty;
        if (isCard) {
            const rightSide = band ? band !== 'left' : Math.random() < 0.72;
            tx = rightSide ? rand(w * 0.58, w * 0.94) : rand(w * 0.06, w * 0.26);
            ty = rand(h * 0.12, h * 0.82);
        } else if (s.zone === 'cta') {
            const left = band ? band === 'left' : Math.random() < 0.5;
            tx = left ? rand(w * 0.10, w * 0.28) : rand(w * 0.72, w * 0.90);
            ty = rand(h * 0.15, h * 0.55);
        } else {
            const chosen = band || (Math.random() < 0.44 ? 'sky' : (Math.random() < 0.5 ? 'left' : 'right'));
            if (chosen === 'sky' || !isWide) {
                tx = isWide
                    ? (Math.random() < 0.5 ? rand(w * 0.10, w * 0.30) : rand(w * 0.70, w * 0.90))
                    : (Math.random() < 0.5 ? rand(w * 0.10, w * 0.34) : rand(w * 0.66, w * 0.90));
                ty = rand(Math.min(h * 0.06, 170), Math.min(h * 0.16, 440));
            } else if (chosen === 'left') {
                tx = rand(w * 0.06, w * 0.19);
                ty = rand(h * 0.16, h * 0.90);
            } else {
                tx = rand(w * 0.81, w * 0.94);
                ty = rand(h * 0.16, h * 0.90);
            }
        }

        const startY = Math.min(h, ty + (isCard ? rand(90, 170) : rand(180, 320)));
        const startX = tx + rand(isCard ? -24 : -42, isCard ? 24 : 42);
        s.rockets.push({
            x: startX,
            y: startY,
            sx: startX,
            sy: startY,
            tx,
            ty,
            progress: 0,
            speed: isCard ? rand(1.15, 1.65) : rand(1.0, 1.45),
            pal: pal || pick(isCard ? cardPalettes : palettes),
            style: pick(['peony', 'willow', 'double']),
            trail: []
        });
    }

    function burstForState(s, x, y, pal, style) {
        const isCard = s.zone === 'card';
        const isNarrow = s.width < 900;
        const baseScale = isCard
            ? (isNarrow ? 0.85 : 1.18) * rand(0.9, 1.24)
            : (s.zone === 'cta' ? 1.35 : (isNarrow ? 1.15 : 1.85)) * rand(0.92, 1.28);
        const alphaMul = isCard
            ? 0.56
            : (isNarrow ? 0.62 : (s.zone === 'cta' ? 0.78 : 0.88));

        s.flashes.push({
            x, y,
            r: (isCard ? 16 : 22) * baseScale,
            maxR: (isCard ? 85 : 110) * baseScale,
            alpha: (isCard ? 0.22 : 0.32) * alphaMul,
            color: pal.core
        });

        const addParticle = (vx, vy, drag, gravity, maxLife, size, colorCss, twinkle, willow) => {
            s.particles.push({
                x, y,
                vx, vy, drag, gravity,
                life: 0, maxLife, size, colorCss, alphaMul, twinkle, willow,
                tx: [x], ty: [y]
            });
        };

        if (style === 'peony') {
            const count = Math.round(isCard ? rand(18, 26) : rand(28, 38));
            for (let i = 0; i < count; i++) {
                const angle = (Math.PI * 2 * i) / count + rand(-0.08, 0.08);
                const speed = rand(72, 160) * baseScale;
                const colorCss = i % 3 === 0 ? pal.cCss : (i % 2 === 0 ? pal.pCss : pal.sCss);
                addParticle(Math.cos(angle) * speed, Math.sin(angle) * speed, 0.974, 42, rand(1.45, 2.15), isCard ? rand(2.1, 3.2) : rand(2.1, 3.5), colorCss, Math.random() < 0.4, false);
            }
        } else if (style === 'willow') {
            const count = Math.round(isCard ? rand(16, 22) : rand(24, 32));
            for (let i = 0; i < count; i++) {
                const angle = (Math.PI * 2 * i) / count + rand(-0.1, 0.1);
                const speed = rand(56, 128) * baseScale;
                const colorCss = i % 3 === 0 ? pal.sCss : pal.pCss;
                addParticle(Math.cos(angle) * speed, Math.sin(angle) * speed - 14, 0.968, 72, rand(1.9, 2.7), isCard ? rand(1.9, 2.8) : rand(1.8, 2.9), colorCss, true, true);
            }
        } else {
            const outerCount = isCard ? 16 : 22;
            const innerCount = isCard ? 9 : 12;
            for (let i = 0; i < outerCount; i++) {
                const angle = (Math.PI * 2 * i) / outerCount + rand(-0.03, 0.03);
                const speed = rand(120, 146) * baseScale;
                addParticle(Math.cos(angle) * speed, Math.sin(angle) * speed, 0.974, 36, rand(1.4, 1.9), isCard ? rand(2.1, 3.1) : rand(2.1, 3.5), i % 2 === 0 ? pal.pCss : pal.sCss, Math.random() < 0.32, false);
            }
            for (let i = 0; i < innerCount; i++) {
                const angle = (Math.PI * 2 * i) / innerCount;
                const speed = rand(52, 70) * baseScale;
                addParticle(Math.cos(angle) * speed, Math.sin(angle) * speed, 0.968, 26, rand(1.15, 1.6), isCard ? rand(1.9, 2.7) : rand(1.8, 2.9), pal.cCss, true, false);
            }
        }
    }

    // Throttle loop to ~36 FPS (silky smooth for ambient fireworks; ~40% savings on 60Hz, ~70% on 120Hz ProMotion)
    const FRAME_MS = 1000 / 36;
    let lastTime = performance.now();
    let rafId = null;

    function tick(now) {
        if (now - lastTime < FRAME_MS) {
            rafId = requestAnimationFrame(tick);
            return;
        }
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        for (let idx = 0; idx < instances.length; idx++) {
            const s = instances[idx];
            if (!s.inView) continue;
            const { ctx, width: w, height: h } = s;
            if (!w || !h) continue;

            const isCard = s.zone === 'card';

            // Fire scheduled initial bursts
            if (s.scheduledInitial && s.scheduledInitial.length) {
                while (s.scheduledInitial.length && now >= s.scheduledInitial[0].at) {
                    const item = s.scheduledInitial.shift();
                    launchForState(s, item.band, item.pal);
                }
            }

            // Periodic spawning
            if (now >= s.nextSpawnAt) {
                launchForState(s);
                s.nextSpawnAt = now + (isCard ? rand(2600, 4200) : (s.zone === 'cta' ? rand(2600, 3800) : rand(1350, 2300)));
            }

            // Skip redrawing idle canvases completely
            if (!s.flashes.length && !s.rockets.length && !s.particles.length) {
                if (s.dirty) {
                    ctx.clearRect(0, 0, w, h);
                    s.dirty = false;
                }
                continue;
            }
            s.dirty = true;

            ctx.clearRect(0, 0, w, h);

            // Soft center flashes (short-lived radial bloom)
            for (let i = s.flashes.length - 1; i >= 0; i--) {
                const f = s.flashes[i];
                f.r += (f.maxR - f.r) * (dt * 6.0);
                f.alpha -= dt * 1.45;
                if (f.alpha <= 0.01) {
                    s.flashes.splice(i, 1);
                    continue;
                }
                const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
                grad.addColorStop(0, rgba(f.color, f.alpha));
                grad.addColorStop(0.45, rgba(f.color, f.alpha * 0.22));
                grad.addColorStop(1, rgba(f.color, 0));
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                ctx.fill();
            }

            // Update & draw ascending rockets with single-path tail + head
            const rocketPal = isCard ? cardPalettes[0] : palettes[0];
            ctx.strokeStyle = rocketPal.pCss;
            ctx.fillStyle = rocketPal.cCss;
            for (let i = s.rockets.length - 1; i >= 0; i--) {
                const r = s.rockets[i];
                r.progress += dt * r.speed;
                const ease = 1 - Math.pow(1 - Math.min(1, r.progress), 2.1);
                r.x = r.sx + (r.tx - r.sx) * ease;
                r.y = r.sy + (r.ty - r.sy) * ease;
                r.trail.push([r.x, r.y]);
                if (r.trail.length > 7) r.trail.shift();

                if (r.trail.length > 1) {
                    ctx.globalAlpha = isCard ? 0.36 : 0.68;
                    ctx.lineWidth = isCard ? 1.7 : 2.1;
                    ctx.beginPath();
                    ctx.moveTo(r.trail[0][0], r.trail[0][1]);
                    for (let j = 1; j < r.trail.length; j++) {
                        ctx.lineTo(r.trail[j][0], r.trail[j][1]);
                    }
                    ctx.stroke();
                }

                ctx.globalAlpha = isCard ? 0.48 : 0.95;
                ctx.beginPath();
                ctx.arc(r.x, r.y, isCard ? 2.2 : 2.8, 0, Math.PI * 2);
                ctx.fill();

                if (r.progress >= 1) {
                    burstForState(s, r.tx, r.ty, r.pal, r.style);
                    s.rockets.splice(i, 1);
                }
            }

            // Update & draw burst sparks using 2 batched polylines (tail + head) & globalAlpha
            for (let i = s.particles.length - 1; i >= 0; i--) {
                const p = s.particles[i];
                p.life += dt;
                if (p.life >= p.maxLife) {
                    s.particles.splice(i, 1);
                    continue;
                }

                const stepDrag = Math.pow(p.drag, dt * 60);
                p.vx *= stepDrag;
                p.vy *= stepDrag;
                p.vy += p.gravity * dt;
                p.x += p.vx * dt;
                p.y += p.vy * dt;

                p.tx.push(p.x);
                p.ty.push(p.y);
                const maxLen = p.willow ? 10 : 7;
                if (p.tx.length > maxLen) {
                    p.tx.shift();
                    p.ty.shift();
                }

                const t = p.life / p.maxLife;
                let alpha = Math.pow(1 - t, p.willow ? 1.15 : 1.4) * p.alphaMul;
                if (p.twinkle && t > 0.30) {
                    alpha *= (0.45 + 0.55 * Math.abs(Math.sin(now * 0.028 + i * 2.1)));
                }

                const len = p.tx.length;
                ctx.strokeStyle = p.colorCss;
                if (len > 2) {
                    const mid = len >> 1;
                    // Tail half (soft)
                    ctx.globalAlpha = alpha * 0.36;
                    ctx.lineWidth = Math.max(0.8, p.size * 0.55);
                    ctx.beginPath();
                    ctx.moveTo(p.tx[0], p.ty[0]);
                    for (let j = 1; j <= mid; j++) ctx.lineTo(p.tx[j], p.ty[j]);
                    ctx.stroke();

                    // Head half (bright)
                    ctx.globalAlpha = alpha * 0.90;
                    ctx.lineWidth = Math.max(1.0, p.size * 0.92);
                    ctx.beginPath();
                    ctx.moveTo(p.tx[mid], p.ty[mid]);
                    for (let j = mid + 1; j < len; j++) ctx.lineTo(p.tx[j], p.ty[j]);
                    ctx.stroke();
                } else if (len === 2) {
                    ctx.globalAlpha = alpha * 0.90;
                    ctx.lineWidth = Math.max(1.0, p.size * 0.9);
                    ctx.beginPath();
                    ctx.moveTo(p.tx[0], p.ty[0]);
                    ctx.lineTo(p.tx[1], p.ty[1]);
                    ctx.stroke();
                }

                if (t < 0.85) {
                    ctx.fillStyle = p.colorCss;
                    ctx.globalAlpha = Math.min(1, alpha * 1.1);
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size * 0.82, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            ctx.globalAlpha = 1;
        }

        rafId = requestAnimationFrame(tick);
    }

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        } else if (!rafId) {
            lastTime = performance.now();
            rafId = requestAnimationFrame(tick);
        }
    });

    rafId = requestAnimationFrame(tick);
}
window.initNewYearFireworks = initNewYearFireworks;

function renderMonthlySpecials(customConfig) {
    const config = customConfig || (typeof MONTHLY_SPECIALS_CONFIG !== 'undefined' ? MONTHLY_SPECIALS_CONFIG : null);
    if (!config) {
        console.error('MONTHLY_SPECIALS_CONFIG is not defined. Please include specials-data.js before specials-renderer.js or pass config to renderMonthlySpecials(config).');
        return '';
    }
    window.__currentSpecialsConfig = config;

    const { meta, featuredSteps, additionalPromos, brandPillars } = config;

    const isJanuary = (meta.month && meta.month.toLowerCase().includes('january')) || (meta.campaignLabel && meta.campaignLabel.toLowerCase().includes('january'));
    const isOctober = (meta.month && meta.month.toLowerCase().includes('october')) || (meta.title && meta.title.toLowerCase().includes('october'));
    const isNovember = (meta.month && meta.month.toLowerCase().includes('november')) || (meta.title && meta.title.toLowerCase().includes('november')) || (meta.campaignLabel && meta.campaignLabel.toLowerCase().includes('november'));
    const isDecember = (meta.month && meta.month.toLowerCase().includes('december')) || (meta.title && meta.title.toLowerCase().includes('seoul much glow')) || (meta.campaignLabel && meta.campaignLabel.toLowerCase().includes('december'));

    if (isJanuary) {
        return renderJanuarySpecials(config);
    }

    if (isDecember) {
        return renderDecemberSpecials(config);
    }

    if (isNovember) {
        return renderNovemberSpecials(config);
    }

    // --- VIEW 1: Web Interactive 3-Step Cards ---
    const webStepsHTML = featuredSteps.map((stepItem, index) => {
        const delayClass = `delay-${(index + 1) * 100}`;
        const cardBgImage = stepItem.cardBackground || meta.cardBackground || 'assets/dallas_fall_card_bg.jpg';
        const tagsHTML = stepItem.tags ? stepItem.tags.map(tag => 
            isOctober
                ? `<span class="text-[9px] uppercase tracking-wider font-semibold px-2.5 py-1 bg-[#de542f]/10 text-[#de542f] rounded-full border border-[#de542f]/25">${tag}</span>`
                : `<span class="text-[9px] uppercase tracking-wider font-semibold px-2.5 py-1 bg-warm-gold/10 text-warm-gold rounded-full border border-warm-gold/20">${tag}</span>`
        ).join(' ') : '';

        const badgeColor = isOctober ? 'text-[#de542f]' : 'text-warm-gold';
        const titleColor = isOctober ? 'text-[#3c0201]' : 'text-near-black';
        const cardBorderColor = isOctober ? 'border-[#e8a36e]/40 hover:border-[#de542f]/60' : 'border-warm-gold/30 hover:border-warm-gold/60';
        const hookColor = isOctober ? 'text-[#de542f]' : 'text-[#b85324]';
        const priceColor = isOctober ? 'text-[#3c0201]' : 'text-near-black';
        const ctaBtnClass = isOctober 
            ? 'btn-halloween btn-sm inline-flex items-center justify-center gap-2 w-full md:w-auto px-6 py-2.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider' 
            : 'btn-primary btn-sm inline-flex items-center justify-center gap-2 w-full md:w-auto';
        const ctaBtnInlineStyle = isOctober ? 'style="background-color: #e13f00 !important; color: #ffffff !important;"' : '';

        if (isOctober) {
            // For October cards: full max-w-7xl width matching the site, background pushed far right so device is clearly visible,
            // gradient cleanly protects left text area with a subtle warm porcelain depth gradient while opening up the right side for the device.
            const cardBgInlineStyle = `background: linear-gradient(135deg, #FFFDFB 0%, #FAF5EE 42%, rgba(250, 245, 238, 0.85) 54%, rgba(250, 245, 238, 0) 66%), url('${cardBgImage}'); background-size: auto 100%; background-position: right center; background-repeat: no-repeat;`;

            return `
                <div class="bg-white rounded-[24px] border ${cardBorderColor} p-4 md:p-6 pl-4 md:pl-56 shadow-soft hover:shadow-2xl transition-all duration-500 flex flex-col md:grid md:grid-cols-[1fr_auto] items-stretch gap-6 md:gap-8 group animate-on-scroll fade-up relative min-h-[160px] overflow-hidden w-full ${delayClass}" style="${cardBgInlineStyle}">
                    <!-- Left Image Container (4:5 Aspect Ratio on Mobile) -->
                    <div class="w-full md:w-44 aspect-[4/5] md:aspect-auto h-auto md:h-auto md:absolute md:top-4 md:bottom-4 md:left-4 rounded-[18px] overflow-hidden bg-off-white shrink-0 border border-charcoal/10 relative z-10">
                        <img src="${stepItem.image}" alt="${stepItem.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                    </div>

                    <!-- Center: Content Area -->
                    <div class="text-left flex flex-col justify-between h-full py-1 pr-0 md:pr-4 relative z-10">
                        <div>
                            <span class="text-[10px] tracking-[0.3em] font-bold ${badgeColor} uppercase block mb-1">${stepItem.badge}</span>
                            <h3 class="font-heading text-xl md:text-2xl ${titleColor} font-bold tracking-wide mb-1">${stepItem.title}</h3>
                            <p class="font-body text-xs font-semibold text-taupe tracking-wider uppercase mb-2">${stepItem.subtitle}</p>
                            ${stepItem.hook ? `<p class="font-serif italic text-sm md:text-base ${hookColor} font-semibold mb-2.5"><em>${stepItem.hook}</em></p>` : ''}
                            <p class="font-body text-sm text-charcoal/80 leading-relaxed mb-4 max-w-xl">${stepItem.description}</p>
                        </div>
                        <div class="flex flex-wrap gap-2">${tagsHTML}</div>
                    </div>

                    <!-- Right Column: Price Top + Book Button Bottom -->
                    <div class="flex flex-col justify-between items-center md:items-end h-full py-1 shrink-0 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0 border-charcoal/5 z-10">
                        <!-- Top Right Price -->
                        <div class="text-center md:text-right mb-4 md:mb-0 bg-white/90 backdrop-blur-sm px-3.5 py-2 rounded-xl border border-[#e8a36e]/30 shadow-sm inline-block">
                            ${stepItem.price ? `
                                <span class="font-body text-2xl md:text-3xl font-extrabold ${priceColor} tracking-tight leading-none block">${stepItem.price}</span>
                                ${stepItem.priceDetail ? `<span class="block text-[10px] ${isOctober ? 'text-[#de542f]' : 'text-taupe'} font-bold tracking-wider uppercase mt-1">${stepItem.priceDetail}</span>` : ''}
                            ` : ''}
                        </div>

                        <!-- Bottom Right Book Button -->
                        <div>
                            <a href="${stepItem.bookingUrl}" target="_blank" class="${ctaBtnClass}" ${ctaBtnInlineStyle}>
                                <span>Book Now</span>
                                <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                            </a>
                        </div>
                    </div>
                </div>
            `;
        }

        const cardBgInlineStyle = `background-image: linear-gradient(to right, rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.94) 50%, rgba(255, 255, 255, 0.70) 75%, rgba(255, 255, 255, 0.25) 100%), url('${cardBgImage}'); background-size: cover; background-position: right center;`;

        return `
            <div class="bg-white rounded-[24px] border ${cardBorderColor} p-4 md:p-6 pl-4 md:pl-56 shadow-soft hover:shadow-2xl transition-all duration-500 flex flex-col md:grid md:grid-cols-[1fr_auto] items-stretch gap-6 md:gap-8 group animate-on-scroll fade-up relative min-h-[160px] overflow-hidden ${delayClass}" style="${cardBgInlineStyle}">
                <!-- Left Image Container (4:5 Aspect Ratio on Mobile to show full image) -->
                <div class="w-full md:w-44 aspect-[4/5] md:aspect-auto h-auto md:h-auto md:absolute md:top-4 md:bottom-4 md:left-4 rounded-[18px] overflow-hidden bg-off-white shrink-0 border border-charcoal/10 relative z-10">
                    <img src="${stepItem.image}" alt="${stepItem.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                </div>

                <!-- Center: Content Area (Full height flex column) -->
                <div class="text-left flex flex-col justify-between h-full py-1 pr-0 md:pr-4 relative z-10">
                    <div>
                        <span class="text-[10px] tracking-[0.3em] font-bold ${badgeColor} uppercase block mb-1">${stepItem.badge}</span>
                        <h3 class="font-heading text-xl md:text-2xl ${titleColor} font-bold tracking-wide mb-1">${stepItem.title}</h3>
                        <p class="font-body text-xs font-semibold text-taupe tracking-wider uppercase mb-2">${stepItem.subtitle}</p>
                        ${stepItem.hook ? `<p class="font-serif italic text-sm md:text-base ${hookColor} font-semibold mb-2.5"><em>${stepItem.hook}</em></p>` : ''}
                        <p class="font-body text-sm text-charcoal/80 leading-relaxed mb-4 max-w-2xl">${stepItem.description}</p>
                    </div>
                    <div class="flex flex-wrap gap-2">${tagsHTML}</div>
                </div>

                <!-- Right Column: Price Top + Book Button Bottom (Clean vertical separation) -->
                <div class="flex flex-col justify-between items-center md:items-end h-full py-1 shrink-0 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0 border-charcoal/5 z-10">
                    <!-- Top Right Price -->
                    <div class="text-center md:text-right mb-4 md:mb-0 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl border ${isOctober ? 'border-[#e8a36e]/30' : 'border-white/80'} shadow-sm inline-block">
                        ${stepItem.price ? `
                            <span class="font-body text-2xl md:text-3xl font-extrabold ${priceColor} tracking-tight leading-none block">${stepItem.price}</span>
                            ${stepItem.priceDetail ? `<span class="block text-[10px] ${isOctober ? 'text-[#de542f]' : 'text-taupe'} font-bold tracking-wider uppercase mt-1">${stepItem.priceDetail}</span>` : ''}
                        ` : ''}
                    </div>

                    <!-- Bottom Right Book Button -->
                    <div>
                        <a href="${stepItem.bookingUrl}" target="_blank" class="${ctaBtnClass}" ${ctaBtnInlineStyle}>
                            <span>Book Now</span>
                            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Additional Offers Grid HTML
    const additionalPromosHTML = (additionalPromos && additionalPromos.length > 0) ? `
        <div class="mt-16">
            <div class="text-center mb-10">
                <span class="text-[10px] uppercase tracking-[0.3em] font-bold text-taupe block mb-1">More Featured Offers</span>
                <h3 class="heading-wide text-2xl text-near-black">Exclusive Add-On Treatments</h3>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                ${additionalPromos.map((promo, index) => {
                    const delayClass = `delay-${(index + 1) * 100}`;
                    return `
                        <div class="product-card group bg-white shadow-soft rounded-[20px] flex flex-col overflow-hidden animate-on-scroll fade-up ${delayClass}">
                            <div class="h-60 overflow-hidden bg-charcoal/5 relative">
                                <img src="${promo.image}" alt="${promo.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                            </div>
                            <div class="p-8 text-center flex flex-col flex-1">
                                <span class="text-[9px] tracking-[0.3em] text-warm-gold uppercase font-bold mb-2">${promo.badge}</span>
                                <h3 class="heading-wide text-lg mb-3 text-near-black">${promo.title}</h3>
                                <div class="mb-4 flex justify-center items-end gap-2">
                                    <span class="font-body text-2xl font-extrabold text-near-black tracking-tight">${promo.price}</span>
                                    ${promo.originalPrice ? `<span class="text-[10px] font-body text-charcoal/40 italic line-through mb-0.5">Regular ${promo.originalPrice}</span>` : ''}
                                </div>
                                <p class="font-body text-xs text-charcoal/60 mb-6 leading-relaxed flex-1">${promo.description}</p>
                                <a href="${promo.bookingUrl}" target="_blank" class="text-[10px] uppercase tracking-[0.3em] font-bold text-taupe border-b border-taupe/20 pb-1 hover:border-taupe transition-all w-max mx-auto">Book Now</a>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    ` : '';

    // Brand Pillars HTML
    const pillarsCount = brandPillars ? brandPillars.length : 4;
    const gridColsClass = pillarsCount === 5 ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5' : 'grid-cols-2 md:grid-cols-4';
    const pillarsHTML = (brandPillars || []).map(pillar => `
        <div class="flex items-center gap-3 justify-center text-left">
            <div class="w-10 h-10 rounded-full ${isOctober ? 'bg-[#de542f]/15 text-[#de542f] border-[#de542f]/30' : 'bg-warm-gold/10 text-warm-gold border-warm-gold/20'} flex items-center justify-center shrink-0 border">
                <i data-lucide="${pillar.icon}" class="w-5 h-5"></i>
            </div>
            <div>
                <h4 class="font-heading text-xs font-bold text-near-black uppercase tracking-wider">${pillar.title}</h4>
                <p class="font-body text-[10px] ${isOctober ? 'text-[#de542f]' : 'text-taupe'} tracking-wide">${pillar.subtitle}</p>
            </div>
        </div>
    `).join('');

    // --- VIEW 2: 4:5 Aspect Ratio Print Flyer Canvas (Matching Wireframe Layout) ---
    const flyerCardsHTML = featuredSteps.map((stepItem) => {
        return `
            <div class="bg-white/95 rounded-[16px] border border-charcoal/15 p-3.5 pl-32 sm:pl-36 shadow-sm relative flex flex-col justify-center min-h-[132px] sm:min-h-[138px] overflow-hidden group w-full max-w-[590px]">
                <!-- Product / Service Image (Left) -->
                <div class="absolute top-3 bottom-3 left-3 w-24 sm:w-26 rounded-xl bg-off-white shrink-0 border border-charcoal/10 overflow-hidden">
                    <img src="${stepItem.image}" alt="${stepItem.title}" class="w-full h-full object-cover">
                </div>

                <!-- Center Content: Benefit, Name, Product, Details -->
                <div class="text-left pr-28 sm:pr-30">
                    <span class="text-[9px] tracking-[0.2em] font-bold ${isOctober ? 'text-[#de542f]' : 'text-warm-gold'} uppercase block mb-0.5">
                        ${stepItem.badge}
                    </span>
                    <h3 class="font-heading text-base sm:text-[17px] ${isOctober ? 'text-[#3c0201]' : 'text-near-black'} font-bold tracking-wider leading-snug">
                        ${stepItem.title}
                    </h3>
                    <p class="font-body text-[11px] font-semibold text-taupe tracking-wide mb-1">
                        ${stepItem.subtitle}
                    </p>
                    ${stepItem.hook ? `<p class="font-serif italic text-[10.5px] ${isOctober ? 'text-[#de542f]' : 'text-[#b85324]'} font-semibold mb-1"><em>${stepItem.hook}</em></p>` : ''}
                    <p class="font-body text-[10px] text-charcoal/80 leading-relaxed">
                        ${stepItem.description}
                    </p>
                </div>

                <!-- Lower Right Corner: Price Block -->
                <div class="absolute bottom-3 right-3.5 text-right max-w-[130px]">
                    <div class="font-body text-xl font-extrabold ${isOctober ? 'text-[#3c0201]' : 'text-near-black'} tracking-tight leading-none">
                        ${stepItem.price}
                    </div>
                    ${stepItem.priceDetail ? `<span class="text-[8px] font-bold ${isOctober ? 'text-[#de542f]' : 'text-taupe'} uppercase tracking-wider block mt-1 leading-snug">${stepItem.priceDetail}</span>` : ''}
                </div>
            </div>
        `;
    }).join('');

    const flyerPillarsText = (brandPillars && brandPillars.length > 0)
        ? brandPillars.map(p => `${p.title}: ${p.subtitle}`).join(' • ')
        : 'KOREAN EXPERTISE • PHYSICIAN GUIDED CARE • CUSTOMIZED TREATMENT • HEALTHY SKIN. LASTING GLOW.';

    const heroBgStyle = meta.headerBackground 
        ? `background-image: linear-gradient(to bottom, rgba(250, 248, 245, 0.85) 0%, rgba(250, 248, 245, 0.95) 100%), url('${meta.headerBackground}'); background-size: cover; background-position: center top;` 
        : '';

    if (isOctober) {
        return `
        <!-- Main Campaign Header Section (October Unified Instagram-Ready Showcase) -->
        <section id="promotions-hero" data-nav-theme="light" class="py-12 md:py-20 bg-off-white relative overflow-hidden">
            <div class="starburst-container"><div class="sb-3"></div></div>
            <div class="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">

                <!-- Instagram Screenshot Flyer Block Container -->
                <div id="october-screenshot-block" class="max-w-7xl mx-auto rounded-[32px] md:rounded-[40px] border-2 border-[#e8a36e]/45 shadow-2xl overflow-hidden relative mb-12 animate-on-scroll fade-up bg-[#fdfaf6]">
                    
                    <!-- Screenshot Container Top Header Banner with Big Tex Fair Background (Smoothly Faded at Bottom) -->
                    <div class="relative w-full overflow-hidden pt-8 pb-2 sm:pt-10 sm:pb-3 md:pt-12 md:pb-3 px-4 sm:px-8 text-center flex flex-col items-center" style="background-image: linear-gradient(to bottom, rgba(253, 250, 246, 0) 0%, rgba(253, 250, 246, 0) 70%, rgba(253, 250, 246, 0.75) 88%, #fdfaf6 100%), url('assets/october_header_bg.jpg'); background-size: cover; background-position: center top; background-repeat: no-repeat;">
                        <!-- Bottom Gradient Fade Layer for Seamless Blending into the Container Background -->
                        <div class="absolute inset-x-0 bottom-0 h-14 sm:h-16 bg-gradient-to-t from-[#fdfaf6] to-transparent pointer-events-none z-1"></div>

                        <!-- Center Header: Glow or Treat Logo + Original Text with Autumn Colors -->
                        <div class="relative z-10 max-w-4xl mx-auto px-4 py-2 text-center rounded-2xl bg-white/40 md:bg-transparent backdrop-blur-[2px] md:backdrop-blur-none">
                            ${meta.pillImage ? `
                                <div class="mb-3 sm:mb-4 flex justify-center">
                                    <img src="${meta.pillImage}" alt="${meta.pill || 'Glow or Treat'}" class="h-24 sm:h-32 md:h-36 w-auto max-w-full object-contain mx-auto drop-shadow-sm">
                                </div>
                            ` : (meta.pill ? `
                                <div class="mb-3">
                                    <span class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.25em] uppercase bg-[#e13f00]/15 text-[#e13f00] border border-[#e13f00]/30 shadow-sm">
                                        <i data-lucide="sparkles" class="w-3.5 h-3.5 text-[#e13f00]"></i>
                                        ${meta.pill}
                                    </span>
                                </div>
                            ` : '')}

                            <span class="inline-block text-[10px] md:text-xs tracking-[0.35em] text-[#e13f00] uppercase font-bold mb-2 italic whitespace-nowrap drop-shadow-xs">${meta.badge}</span>
                            <h1 class="heading-wide text-2xl sm:text-3xl md:text-5xl text-[#3c0201] mb-2 uppercase tracking-[0.12em] leading-tight drop-shadow-xs">
                                <span class="block whitespace-nowrap">${meta.titleLine1 || 'The SUA Glow'}</span>
                                <span class="block">${meta.titleLine2 || 'October Edit'}</span>
                            </h1>
                            <p class="font-body text-[#e13f00] italic tracking-widest uppercase text-xs md:text-base mb-3 font-semibold">${meta.subtitle}</p>

                            <!-- Enhanced High-Contrast Autumn Pill Tagline (Balanced & Wide, No Dangling Words) -->
                            <div class="mb-2 mt-2 flex justify-center px-2">
                                <div class="inline-block px-6 sm:px-8 py-3 sm:py-3.5 rounded-2xl md:rounded-full text-xs sm:text-[13px] md:text-sm font-normal bg-[#fff8f3]/95 backdrop-blur-md border border-[#de542f]/35 shadow-sm max-w-3xl lg:max-w-4xl mx-auto leading-relaxed text-center [text-wrap:balance]">
                                    <span class="text-[#c93b00] font-bold">Scary-dry skin or hair looking a little haunted?</span>
                                    <span class="text-[#3c0201]/90 font-medium">Dallas fall meets authentic <span class="whitespace-nowrap">K-Beauty</span>.</span>
                                    <span class="text-charcoal/85">Three October-only ways to lift, repair + renew with zero tricks and&nbsp;all&nbsp;treats.</span>
                                </div>
                            </div>

                            ${meta.tagline ? `<p class="font-body text-xs sm:text-sm text-charcoal/80 max-w-xl mx-auto mb-2 leading-relaxed">${meta.tagline}</p>` : ''}
                        </div>
                    </div>

                    <!-- The 3 Service Areas in their own Container -->
                    <div class="px-4 sm:px-8 md:px-10 pt-1 pb-8 space-y-6 relative z-10">
                        ${webStepsHTML}
                    </div>

                    <!-- Screenshot Container Bottom Brand & Details Footer -->
                    <div class="mt-8 pt-5 pb-8 px-6 sm:px-10 border-t border-[#e8a36e]/30 text-center relative z-10 bg-white/50 backdrop-blur-sm">
                        <p class="font-heading text-xs sm:text-sm font-bold tracking-wider text-[#3c0201] uppercase mb-1">
                            SUA K-Glow Medical Aesthetics • Carrollton HQ
                        </p>
                        <p class="font-body text-[11px] text-charcoal/70 tracking-wide mb-1.5">
                            Korean-Founded • Korean PA-C Provider • Physician-Guided
                        </p>
                        <p class="font-body text-[10px] text-[#de542f] font-semibold tracking-wider uppercase mb-1">
                            Book Online: suaglow.com • @suakglow
                        </p>
                        <p class="font-body text-[9px] text-charcoal/45 italic max-w-xl mx-auto leading-relaxed">
                            ${meta.terms}
                        </p>
                    </div>
                </div>

                <!-- Download / Share Flyer Action Button -->
                <div class="text-center mb-16 print:hidden animate-on-scroll fade-up">
                    <button type="button" onclick="downloadFlyerImage()" id="download-flyer-btn" class="btn-halloween px-8 py-3.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider inline-flex items-center gap-2 shadow-xl hover:shadow-2xl transition-all cursor-pointer" style="background-color: #e13f00 !important; color: #ffffff !important;">
                        <i data-lucide="download" class="w-4 h-4"></i>
                        <span>Download & Share October Flyer</span>
                    </button>
                </div>

                ${additionalPromosHTML}

                <!-- Brand Pillars -->
                <div class="pt-12 border-t border-charcoal/10 max-w-7xl mx-auto animate-on-scroll fade-up">
                    <div class="grid ${gridColsClass} gap-6 md:gap-8">
                        ${pillarsHTML}
                    </div>
                </div>
            </div>

            <!-- Flyer Lightbox Modal (For Mobile & Quick Share) -->
            <div id="specials-flyer-lightbox" class="fixed inset-0 z-[100] hidden items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto" onclick="if(event.target === this) closeFlyerLightbox();">
                <div class="relative max-w-md w-full flex flex-col items-center text-center my-auto">
                    <!-- Close Button -->
                    <button type="button" onclick="closeFlyerLightbox()" class="absolute -top-12 right-0 z-20 text-white/80 hover:text-white bg-white/10 hover:bg-white/25 rounded-full p-2.5 transition-colors cursor-pointer border border-white/20 shadow-lg" aria-label="Close Lightbox">
                        <i data-lucide="x" class="w-5 h-5"></i>
                    </button>

                    <!-- Flyer Image -->
                    <div class="w-full overflow-hidden rounded-2xl shadow-2xl border border-white/20 bg-near-black mb-5">
                        <img id="lightbox-flyer-img" src="${meta.downloadFlyerImage || 'assets/SUA-Glow-October-Specials.jpg'}" alt="${meta.title || 'SUA Glow Specials Flyer'}" class="w-full h-auto max-h-[72vh] object-contain mx-auto block">
                    </div>

                    <!-- Action Button Below Flyer -->
                    <div class="flex flex-wrap items-center justify-center gap-3 w-full">
                        <button type="button" onclick="downloadFlyerImage()" id="lightbox-share-btn" class="btn-halloween px-8 py-3.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider text-white shadow-xl inline-flex items-center justify-center gap-2 cursor-pointer" style="background-color: #e13f00 !important; color: #ffffff !important;">
                            <i data-lucide="share-2" class="w-4 h-4"></i>
                            <span>Share Flyer</span>
                        </button>
                        <button type="button" onclick="triggerDirectDownloadFromUrl()" class="px-5 py-3 rounded-full text-xs font-heading font-bold uppercase tracking-wider text-white bg-white/15 hover:bg-white/25 border border-white/30 inline-flex items-center justify-center gap-2 transition-all cursor-pointer">
                            <i data-lucide="download" class="w-4 h-4"></i>
                            <span>Download</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
        `;
    }

    return `
        <!-- Main Campaign Header Section -->
        <section id="promotions-hero" data-nav-theme="light" class="py-16 md:py-24 bg-off-white relative overflow-hidden" ${heroBgStyle ? `style="${heroBgStyle}"` : ''}>
            <div class="starburst-container"><div class="sb-3"></div></div>
            <div class="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
                
                <!-- Title Header -->
                <div class="text-center max-w-3xl mx-auto mb-12 animate-on-scroll fade-up">
                    ${meta.pillImage ? `
                        <div class="mb-4 flex justify-center">
                            <img src="${meta.pillImage}" alt="${meta.pill || 'Glow or Treat'}" class="h-28 sm:h-36 md:h-44 w-auto max-w-full object-contain mx-auto">
                        </div>
                    ` : (meta.pill ? `
                        <div class="mb-3">
                            <span class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.25em] uppercase ${isOctober ? 'bg-[#de542f]/15 text-[#de542f] border border-[#de542f]/30 shadow-sm' : 'bg-[#721c24]/10 text-[#8b2635] border border-[#721c24]/20 shadow-sm'}">
                                <i data-lucide="sparkles" class="w-3.5 h-3.5 ${isOctober ? 'text-[#de542f]' : 'text-[#8b2635]'}"></i>
                                ${meta.pill}
                            </span>
                        </div>
                    ` : '')}
                    <span class="inline-block text-[10px] md:text-xs tracking-[0.4em] ${isOctober ? 'text-[#de542f]' : 'text-warm-gold'} uppercase font-bold mb-4 italic whitespace-nowrap">${meta.badge}</span>
                    <h1 class="heading-wide text-3xl md:text-5xl ${isOctober ? 'text-[#3c0201]' : 'text-near-black'} mb-4 uppercase tracking-[0.15em] leading-tight">${meta.title}</h1>
                    <p class="font-body ${isOctober ? 'text-[#de542f]' : 'text-taupe'} italic tracking-widest uppercase text-xs md:text-sm mb-4 font-medium">${meta.subtitle}</p>
                    ${meta.tagline ? `<p class="font-body text-xs md:text-sm text-charcoal/70 max-w-2xl md:max-w-3xl mx-auto mb-6 leading-relaxed [text-wrap:pretty]">${meta.tagline}</p>` : ''}
                    <div class="w-24 h-[1px] ${isOctober ? 'bg-[#de542f]/40' : 'bg-warm-gold/40'} mx-auto"></div>
                </div>

                <!-- Highlight Offer Callout Banner -->
                <div class="max-w-4xl mx-auto mb-12 animate-on-scroll fade-up">
                    <div class="${isOctober ? 'bg-white/95 border border-[#e8a36e]/40 shadow-soft text-charcoal' : 'bg-gradient-to-r from-near-black via-near-black/95 to-near-black border-warm-gold/30 shadow-2xl text-white'} p-8 md:p-10 rounded-[28px] border flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left relative overflow-hidden">
                        <div class="absolute -right-10 -bottom-10 w-48 h-48 ${isOctober ? 'bg-[#e8a36e]/15' : 'bg-warm-gold/10'} rounded-full blur-2xl"></div>
                        <div class="absolute -left-10 -top-10 w-40 h-40 ${isOctober ? 'bg-[#de542f]/10' : 'bg-white/5'} rounded-full blur-2xl"></div>
                        <div class="z-10 max-w-2xl">
                            <span class="text-[10px] uppercase tracking-[0.3em] ${isOctober ? 'text-[#de542f]' : 'text-warm-gold'} font-bold block mb-2">${meta.offerBadge || (isOctober ? 'Exclusive October Offer' : 'Exclusive September Offer')}</span>
                            <h2 class="font-heading text-xl sm:text-2xl md:text-3xl ${isOctober ? 'text-[#3c0201]' : 'text-white'} font-bold tracking-wide leading-tight">${meta.offerCallout}</h2>
                            ${meta.offerTagline ? `
                                <p class="font-heading text-xs sm:text-sm ${isOctober ? 'text-[#de542f]' : 'text-warm-gold'} font-bold tracking-widest uppercase mt-2.5">
                                    ${meta.offerTagline}
                                </p>
                            ` : ''}
                            <p class="font-body text-xs sm:text-sm ${isOctober ? 'text-charcoal/80' : 'text-white/85'} mt-2 leading-relaxed">
                                ${meta.offerSubtext || `Book your consultation during ${meta.month} to redeem.`}
                            </p>
                            ${meta.offerPillars ? `
                                <p class="font-body text-[11px] ${isOctober ? 'text-charcoal/60 border-[#e8a36e]/20' : 'text-white/60 border-white/10'} tracking-wide mt-2 pt-2 border-t">
                                    ${meta.offerPillars}
                                </p>
                            ` : ''}
                        </div>
                        <a href="${meta.offerCtaUrl || meta.bookingUrl}" ${meta.offerCtaUrl && meta.offerCtaUrl.startsWith('#') ? '' : 'target="_blank"'} class="${isOctober ? 'btn-halloween px-8 py-3.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider' : 'btn-primary'} shrink-0 z-10 whitespace-nowrap" ${isOctober ? 'style="background-color: #e13f00 !important; color: #ffffff !important;"' : ''}>
                            ${meta.offerCtaText || 'Claim Offer Today'}
                        </a>
                    </div>
                </div>

                <!-- View Switcher Tabs (Desktop Only) -->
                <div class="hidden md:block mb-12 text-center animate-on-scroll fade-up">
                    <div class="inline-flex p-1.5 bg-white rounded-full border border-charcoal/10 shadow-sm">
                        <button id="tab-program-btn" onclick="switchSpecialsTab('program')" class="px-6 py-2.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider transition-all duration-300 ${isOctober ? 'bg-[#3c0201] text-white' : 'bg-near-black text-warm-gold'} shadow">
                            Featured Offers
                        </button>
                        <button id="tab-poster-btn" onclick="switchSpecialsTab('poster')" class="px-6 py-2.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider transition-all duration-300 text-charcoal/60 hover:text-near-black">
                            Share Flyer
                        </button>
                    </div>
                </div>

                <!-- Mobile View: Link to open Flyer in Lightbox with Share Button -->
                <div class="block md:hidden mb-8 text-center animate-on-scroll fade-up">
                    <button type="button" onclick="openFlyerLightbox()" class="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider ${isOctober ? 'btn-halloween text-white' : 'text-warm-gold bg-near-black hover:bg-warm-gold hover:text-near-black border border-warm-gold/40'} shadow-md transition-all duration-300 cursor-pointer" ${isOctober ? 'style="background-color: #e13f00 !important; color: #ffffff !important;"' : ''}>
                        <i data-lucide="download" class="w-4 h-4"></i>
                        <span>Click to Download & Share Flyer</span>
                    </button>
                </div>

                <!-- VIEW 1: Interactive 3-Step Program View -->
                <div id="specials-program-view" class="space-y-8 max-w-5xl mx-auto">
                    <div class="text-center mb-8">
                        <p class="font-body text-xs text-charcoal/60 uppercase tracking-widest">Inspired by Seoul's aesthetic protocols for seasonal skin & body renewal</p>
                    </div>
                    ${webStepsHTML}
                    ${additionalPromosHTML}

                    <!-- Brand Pillars -->
                    <div class="mt-20 pt-16 border-t border-charcoal/10 max-w-5xl mx-auto animate-on-scroll fade-up">
                        <div class="grid ${gridColsClass} gap-6 md:gap-8">
                            ${pillarsHTML}
                        </div>
                    </div>
                </div>

                <!-- VIEW 2: 4:5 Social Aspect Ratio Interactive Flyer View -->
                <div id="specials-poster-view" class="hidden max-w-[800px] mx-auto animate-on-scroll fade-up">
                    <div class="text-center mb-6 print:hidden">
                        <button onclick="downloadFlyerImage()" id="download-flyer-btn" class="px-6 py-2.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider ${isOctober ? 'btn-halloween text-white' : 'text-warm-gold bg-near-black hover:bg-warm-gold hover:text-near-black border border-warm-gold/40'} shadow-md inline-flex items-center gap-2 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer z-20" ${isOctober ? 'style="background-color: #e13f00 !important; color: #ffffff !important;"' : ''}>
                            <i data-lucide="download" class="w-4 h-4"></i> Click to Download and Share
                        </button>
                    </div>
                    
                    <div class="w-full flex justify-center">
                        <div id="flyer-card-element" class="w-full max-w-[800px] rounded-2xl shadow-2xl overflow-hidden border ${isOctober ? 'border-[#de542f]/30' : 'border-charcoal/10'} bg-white">
                            <img src="${meta.downloadFlyerImage || meta.flyerImage || 'assets/SUA-Glow-October-Specials.jpg'}" alt="${meta.title || 'SUA Glow Specials Flyer'}" class="w-full h-auto block object-contain">
                        </div>
                    </div>
                </div>

                <!-- Terms Fine Print -->
                <div class="mt-12 text-center text-[10px] text-charcoal/40 font-body italic max-w-2xl mx-auto">
                    ${meta.terms}
                </div>
            </div>

            <!-- Flyer Lightbox Modal (For Mobile & Quick Share) -->
            <div id="specials-flyer-lightbox" class="fixed inset-0 z-[100] hidden items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto" onclick="if(event.target === this) closeFlyerLightbox();">
                <div class="relative max-w-md w-full flex flex-col items-center text-center my-auto">
                    <!-- Close Button -->
                    <button type="button" onclick="closeFlyerLightbox()" class="absolute -top-12 right-0 z-20 text-white/80 hover:text-white bg-white/10 hover:bg-white/25 rounded-full p-2.5 transition-colors cursor-pointer border border-white/20 shadow-lg" aria-label="Close Lightbox">
                        <i data-lucide="x" class="w-5 h-5"></i>
                    </button>

                    <!-- Flyer Image -->
                    <div class="w-full overflow-hidden rounded-2xl shadow-2xl border border-white/20 bg-near-black mb-5">
                        <img id="lightbox-flyer-img" src="${meta.downloadFlyerImage || 'assets/SUA-Glow-September-Specials.jpg'}" alt="${meta.title || 'SUA Glow Specials Flyer'}" class="w-full h-auto max-h-[72vh] object-contain mx-auto block">
                    </div>

                    <!-- Action Button Below Flyer -->
                    <div class="flex flex-wrap items-center justify-center gap-3 w-full">
                        <button type="button" onclick="downloadFlyerImage()" id="lightbox-share-btn" class="${isOctober ? 'btn-halloween px-8 py-3.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider text-white shadow-xl' : 'btn-primary text-xs py-3.5 px-8'} inline-flex items-center justify-center gap-2 shadow-xl cursor-pointer" ${isOctober ? 'style="background-color: #e13f00 !important; color: #ffffff !important;"' : ''}>
                            <i data-lucide="share-2" class="w-4 h-4"></i>
                            <span>Share Flyer</span>
                        </button>
                        <button type="button" onclick="triggerDirectDownloadFromUrl()" class="px-5 py-3 rounded-full text-xs font-heading font-bold uppercase tracking-wider text-white bg-white/15 hover:bg-white/25 border border-white/30 inline-flex items-center justify-center gap-2 transition-all cursor-pointer">
                            <i data-lucide="download" class="w-4 h-4"></i>
                            <span>Download</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    `;
}

// Lightbox Open & Close Functions
function openFlyerLightbox() {
    const lightbox = document.getElementById('specials-flyer-lightbox');
    if (lightbox) {
        lightbox.classList.remove('hidden');
        lightbox.classList.add('flex');
        document.body.style.overflow = 'hidden';
        if (window.lucide) {
            lucide.createIcons();
        }
    }
}

function closeFlyerLightbox() {
    const lightbox = document.getElementById('specials-flyer-lightbox');
    if (lightbox) {
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        document.body.style.overflow = '';
    }
}

function triggerDirectDownloadFromUrl() {
    const config = window.__currentSpecialsConfig || {};
    const meta = config.meta || {};
    const flyerUrl = meta.downloadFlyerImage || meta.flyerImage || 'assets/SUA-Glow-September-Specials.jpg';
    const isPng = flyerUrl.toLowerCase().endsWith('.png');
    const ext = isPng ? 'png' : 'jpg';
    const fileName = meta.month ? `SUA-Glow-${meta.month.replace(/\s+/g, '-')}-Specials.${ext}` : `SUA-Glow-Specials.${ext}`;

    fetch(flyerUrl)
        .then(res => res.blob())
        .then(blob => {
            triggerDirectDownload(blob, fileName);
        })
        .catch(err => {
            console.error('Error in direct download:', err);
            const link = document.createElement('a');
            link.href = flyerUrl;
            link.download = fileName;
            link.target = '_blank';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
}

// Close lightbox on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeFlyerLightbox();
    }
});

// Tab Switcher Helper Function
function switchSpecialsTab(tab) {
    const programView = document.getElementById('specials-program-view');
    const posterView = document.getElementById('specials-poster-view');
    const programBtn = document.getElementById('tab-program-btn');
    const posterBtn = document.getElementById('tab-poster-btn');

    const config = window.__currentSpecialsConfig || {};
    const meta = config.meta || {};
    const isOctober = (meta.month && meta.month.toLowerCase().includes('october')) || (meta.title && meta.title.toLowerCase().includes('october'));
    const activeClass = isOctober 
        ? "px-6 py-2.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider transition-all duration-300 bg-[#3c0201] text-white shadow"
        : "px-6 py-2.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider transition-all duration-300 bg-near-black text-warm-gold shadow";
    const inactiveClass = "px-6 py-2.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider transition-all duration-300 text-charcoal/60 hover:text-near-black";

    if (tab === 'program') {
        programView.classList.remove('hidden');
        posterView.classList.add('hidden');
        programBtn.className = activeClass;
        posterBtn.className = inactiveClass;
    } else {
        programView.classList.add('hidden');
        posterView.classList.remove('hidden');
        posterBtn.className = activeClass;
        programBtn.className = inactiveClass;
    }

    if (window.lucide) {
        lucide.createIcons();
    }
}

// Download / Share Flyer Image directly
function downloadFlyerImage() {
    const downloadBtn = document.getElementById('download-flyer-btn');
    const lightboxShareBtn = document.getElementById('lightbox-share-btn');
    const config = window.__currentSpecialsConfig || {};
    const meta = config.meta || {};
    const flyerUrl = meta.downloadFlyerImage || meta.flyerImage || 'assets/SUA-Glow-September-Specials.jpg';
    const isPng = flyerUrl.toLowerCase().endsWith('.png');
    const ext = isPng ? 'png' : 'jpg';
    const fileName = meta.month ? `SUA-Glow-${meta.month.replace(/\s+/g, '-')}-Specials.${ext}` : `SUA-Glow-Specials.${ext}`;

    if (downloadBtn) {
        downloadBtn.innerHTML = `<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i> Preparing Image...`;
    }
    if (lightboxShareBtn) {
        lightboxShareBtn.innerHTML = `<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i> Sharing...`;
    }
    if (window.lucide) lucide.createIcons();

    const resetBtn = () => {
        if (downloadBtn) {
            downloadBtn.innerHTML = `<i data-lucide="download" class="w-4 h-4"></i> Click to Download and Share`;
        }
        if (lightboxShareBtn) {
            lightboxShareBtn.innerHTML = `<i data-lucide="share-2" class="w-4 h-4"></i> <span>Share Flyer</span>`;
        }
        if (window.lucide) lucide.createIcons();
    };

    fetch(flyerUrl)
        .then(res => res.blob())
        .then(blob => {
            const mimeType = flyerUrl.endsWith('.png') ? 'image/png' : 'image/jpeg';
            const file = new File([blob], fileName, { type: mimeType });

            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                navigator.share({
                    title: `SUA K Glow ${meta.month || 'September'} Specials`,
                    text: `Check out SUA K Glow ${meta.month || 'September'} Specials offers!`,
                    files: [file]
                }).catch(err => {
                    console.log('Share sheet dismissed or failed:', err);
                    triggerDirectDownload(blob, fileName);
                }).finally(resetBtn);
            } else {
                triggerDirectDownload(blob, fileName);
                resetBtn();
            }
        })
        .catch(err => {
            console.error('Error loading flyer image asset:', err);
            const fallbackLink = document.createElement('a');
            fallbackLink.href = flyerUrl;
            fallbackLink.download = fileName;
            fallbackLink.target = '_blank';
            document.body.appendChild(fallbackLink);
            fallbackLink.click();
            document.body.removeChild(fallbackLink);
            resetBtn();
        });
}

function triggerDirectDownload(blob, fileName = 'SUA-Glow-September-Specials.jpg') {
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = fileName;
    link.href = blobUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
}
