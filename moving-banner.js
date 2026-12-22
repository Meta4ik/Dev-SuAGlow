// SUA Glow "We're Moving" Editorial Announcement Banner Component
const _SUA_MOVE_BIZ = (typeof window !== 'undefined' && window.SUA_BUSINESS_CONFIG) || {
    name: 'SUA GLOW',
    phone: '972-665-8737',
    bookingUrl: 'https://suaglow.myaestheticrecord.com/online-booking/',
    address: {
        street: '1428 W Hebron Pkwy, Suite 120',
        cityStateZip: 'Carrollton, TX 75010',
        full: '1428 W Hebron Pkwy, Suite 120, Carrollton, TX 75010'
    },
    maps: {
        directionsUrl: 'https://www.google.com/maps/search/?api=1&query=1428+W+Hebron+Pkwy,+Suite+120,+Carrollton,+TX+75010'
    },
    hours: {
        mondayToFriday: '9:30 AM – 5:00 PM',
        saturday: '9:30 AM – 1:00 PM'
    }
};

const _SUA_MOVE_STREET = (_SUA_MOVE_BIZ.address && _SUA_MOVE_BIZ.address.street) || '1428 W Hebron Pkwy, Suite 120';
const _SUA_MOVE_CSZ = (_SUA_MOVE_BIZ.address && _SUA_MOVE_BIZ.address.cityStateZip) || 'Carrollton, TX 75010';
const _SUA_MOVE_FULL = (_SUA_MOVE_BIZ.address && _SUA_MOVE_BIZ.address.full) || '1428 W Hebron Pkwy, Suite 120, Carrollton, TX 75010';
const _SUA_MOVE_PHONE = _SUA_MOVE_BIZ.phone || '972-665-8737';
const _SUA_MOVE_DIR = (_SUA_MOVE_BIZ.maps && _SUA_MOVE_BIZ.maps.directionsUrl) || 'https://www.google.com/maps/search/?api=1&query=1428+W+Hebron+Pkwy,+Suite+120,+Carrollton,+TX+75010';
const _SUA_MOVE_BOOK = _SUA_MOVE_BIZ.bookingUrl || 'https://suaglow.myaestheticrecord.com/online-booking/';
const _SUA_MOVE_PILL_TEXT = 'NEW LOCATION OPENS JANUARY 4';
const _SUA_MOVE_PILL_CHARS = _SUA_MOVE_PILL_TEXT.split('').map((ch, idx) =>
    ch === ' '
        ? `<span class="moving-pill-space" aria-hidden="true">&nbsp;</span>`
        : `<span class="moving-pill-char" style="--char-i:${idx};" aria-hidden="true">${ch}</span>`
).join('');

const MOVING_BANNER_HTML = `
<!-- SUA GLOW "We're Moving" Editorial Announcement Banner -->
<section id="moving-announcement" aria-labelledby="moving-announcement-heading" class="animate-on-scroll relative bg-[#F7F2EA] text-[#23211E] overflow-hidden border-y border-[#AA987C]/25 xl:min-h-[500px] xl:flex xl:items-center">
    <!-- Responsive Art-Directed Background Photo (stacked above copy on mobile/tablet, full-bleed right-aligned on desktop) -->
    <div class="relative w-full aspect-[2/1] sm:aspect-[16/7] lg:max-h-[400px] xl:max-h-none xl:aspect-auto xl:absolute xl:inset-y-0 xl:right-0 xl:w-full xl:max-w-[1680px] xl:h-full overflow-hidden">
        <picture>
            <source media="(min-width: 1280px)" type="image/avif"
                srcset="assets/moving-banner-desktop-1280.avif?v=2 1280w, assets/moving-banner-desktop.avif?v=2 2000w"
                sizes="(min-width: 1680px) 1680px, 100vw">
            <source media="(min-width: 1280px)" type="image/webp"
                srcset="assets/moving-banner-desktop-1280.webp?v=2 1280w, assets/moving-banner-desktop.webp?v=2 2000w"
                sizes="(min-width: 1680px) 1680px, 100vw">
            <source type="image/avif"
                srcset="assets/moving-banner-mobile-768.avif?v=2 768w, assets/moving-banner-mobile.avif?v=2 1360w"
                sizes="100vw">
            <source type="image/webp"
                srcset="assets/moving-banner-mobile-768.webp?v=2 768w, assets/moving-banner-mobile.webp?v=2 1360w"
                sizes="100vw">
            <img src="assets/moving-banner-desktop.webp?v=2"
                alt="Three smiling SUA GLOW team members packing K-Beauty skincare products into moving boxes for our new Carrollton studio"
                width="2000" height="666"
                loading="lazy" decoding="async"
                class="moving-anim moving-reveal-photo w-full h-full object-cover object-top xl:object-[right_top] select-none pointer-events-none">
        </picture>
        <!-- Mobile/Tablet bottom soft ivory blend -->
        <div class="xl:hidden absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#F7F2EA] via-[#F7F2EA]/50 to-transparent pointer-events-none" aria-hidden="true"></div>
        <!-- Desktop left-to-right ivory-to-transparent scrim -->
        <div class="hidden xl:block absolute inset-0 moving-banner-scrim pointer-events-none" aria-hidden="true"></div>
    </div>

    <!-- Editorial Copy Column -->
    <div class="relative z-10 w-full max-w-7xl mx-auto px-6 pt-5 pb-10 sm:py-10 lg:py-12 xl:py-16">
        <div class="w-full max-w-xl xl:w-[43%] xl:max-w-[520px] text-left">
            <div class="mb-3.5 moving-anim moving-reveal-pill moving-delay-1">
                <span class="moving-opening-pill inline-flex items-center px-4 py-1.5 rounded-full font-heading text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em]">
                    <span class="sr-only">${_SUA_MOVE_PILL_TEXT}</span>
                    <span class="moving-pill-track relative z-10 inline-flex items-center" aria-hidden="true">${_SUA_MOVE_PILL_CHARS}</span>
                </span>
            </div>

            <h2 id="moving-announcement-heading" class="heading-wide text-[2rem] sm:text-[2.5rem] xl:text-[3.1rem] text-[#23211E] leading-[1.08] font-light tracking-[0.1em] mb-2.5 moving-anim moving-reveal-headline moving-delay-2">
                WE&rsquo;RE MOVING.
            </h2>

            <p class="font-body text-lg sm:text-[1.25rem] xl:text-[1.35rem] font-semibold normal-case text-[#7A654A] leading-snug tracking-normal mb-4 moving-anim moving-reveal-slide moving-delay-3">
                Same Glow. Beautiful New Space.
            </p>

            <p class="font-body text-sm sm:text-[0.95rem] text-[#404345] leading-relaxed max-w-[38ch] mb-6 moving-anim moving-reveal-up moving-delay-4">
                A new home for your favorite K-Beauty treatments. We can&rsquo;t wait to welcome you.
            </p>

            <address class="not-italic mb-7 moving-anim moving-reveal-address moving-delay-5">
                <a href="${_SUA_MOVE_DIR}" target="_blank" rel="noopener noreferrer"
                    aria-label="Get directions to ${_SUA_MOVE_FULL} on Google Maps"
                    class="group inline-flex items-start gap-3 rounded-xl py-1 -ml-1 px-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6B54] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F2EA]">
                    <span class="moving-pin-badge relative mt-0.5 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#EDE4D6] border border-[#AA987C]/35 text-[#78654C] shrink-0 group-hover:bg-[#7D6B54] group-hover:text-white transition-colors">
                        <i data-lucide="map-pin" class="w-4 h-4" aria-hidden="true"></i>
                    </span>
                    <span class="block">
                        <span class="block font-body text-sm sm:text-[0.95rem] font-semibold text-[#23211E] group-hover:text-[#78654C] group-hover:underline underline-offset-4 transition-colors">
                            ${_SUA_MOVE_STREET}
                        </span>
                        <span class="block font-body text-xs sm:text-sm text-[#5C554D] mt-0.5">
                            ${_SUA_MOVE_CSZ}
                        </span>
                    </span>
                </a>
            </address>

            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-5">
                <a href="${_SUA_MOVE_BOOK}" target="_blank" rel="noopener noreferrer"
                    class="btn-primary moving-banner-btn-primary moving-anim moving-reveal-cta moving-delay-6 w-full sm:w-auto">
                    BOOK YOUR VISIT
                </a>
                <a href="${_SUA_MOVE_DIR}" target="_blank" rel="noopener noreferrer"
                    class="btn-secondary moving-banner-btn-secondary moving-anim moving-reveal-cta moving-delay-7 w-full sm:w-auto">
                    NEW LOCATION DIRECTIONS
                </a>
            </div>

            <p class="font-body text-xs sm:text-[0.8125rem] text-[#5C554D] leading-relaxed moving-anim moving-reveal-fade moving-delay-8">
                Same trusted care. Same phone number.
                <span class="mx-1.5 text-[#AA987C]" aria-hidden="true">&middot;</span>
                <a href="tel:${_SUA_MOVE_PHONE}" aria-label="Call SUA GLOW at ${_SUA_MOVE_PHONE}"
                    class="font-medium text-[#404345] hover:text-[#78654C] underline decoration-[#AA987C]/60 underline-offset-4 transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D6B54] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F2EA]">
                    ${_SUA_MOVE_PHONE}
                </a>
            </p>
        </div>
    </div>
</section>
`;
