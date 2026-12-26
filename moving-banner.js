// SUA Glow "We've Had A Little Work Done" Relocation Announcement Banner Component
const _SUA_MOVE_BIZ = (typeof window !== 'undefined' && window.SUA_BUSINESS_CONFIG) || {
    name: 'SUA GLOW',
    phone: '972-665-8737',
    bookingUrl: 'https://suaglow.myaestheticrecord.com/online-booking/',
    address: {
        street: '1428 W Hebron Pkwy, Ste 120',
        cityStateZip: 'Carrollton, TX 75010',
        full: '1428 W Hebron Pkwy, Ste 120, Carrollton, TX 75010'
    },
    maps: {
        directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=1428+W+Hebron+Pkwy+Ste+120+Carrollton+TX+75010'
    }
};

const _SUA_MOVE_PHONE = _SUA_MOVE_BIZ.phone || '972-665-8737';
const _SUA_MOVE_DIR_NEW = 'https://www.google.com/maps/dir/?api=1&destination=1428+W+Hebron+Pkwy+Ste+120+Carrollton+TX+75010';
const _SUA_MOVE_BOOK = _SUA_MOVE_BIZ.bookingUrl || 'https://suaglow.myaestheticrecord.com/online-booking/';
const _SUA_MOVE_PILL_TEXT = 'NEW LOCATION • JANUARY 4, 2027';
const _SUA_MOVE_PILL_CHARS = _SUA_MOVE_PILL_TEXT.split('').map((ch, idx) =>
    ch === ' '
        ? `<span class="moving-pill-space" aria-hidden="true">&nbsp;</span>`
        : `<span class="moving-pill-char" style="--char-i:${idx};" aria-hidden="true">${ch}</span>`
).join('');

// Build full-width draping catenary Christmas string lights SVG (jewel-toned Red/Green/Gold/Blue glowing bulbs)
function _buildMovingLightsSvg(prefix) {
    const swags = [
        { x0: -10, y0: 10, cx: 145, cy: 62, x1: 300, y1: 10, count: 6 },
        { x0: 300, y0: 10, cx: 445, cy: 56, x1: 590, y1: 9, count: 6 },
        { x0: 590, y0: 9, cx: 740, cy: 64, x1: 890, y1: 10, count: 6 },
        { x0: 890, y0: 10, cx: 1040, cy: 56, x1: 1190, y1: 9, count: 6 },
        { x0: 1190, y0: 9, cx: 1320, cy: 60, x1: 1450, y1: 10, count: 5 }
    ];
    const palette = [
        { core: `url(#${prefix}BulbRed)`, glow: `url(#${prefix}GlowRed)`, grp: 'moving-bulb-a' },
        { core: `url(#${prefix}BulbGreen)`, glow: `url(#${prefix}GlowGreen)`, grp: 'moving-bulb-b' },
        { core: `url(#${prefix}BulbGold)`, glow: `url(#${prefix}GlowGold)`, grp: 'moving-bulb-c' },
        { core: `url(#${prefix}BulbBlue)`, glow: `url(#${prefix}GlowBlue)`, grp: 'moving-bulb-d' }
    ];
    const wirePaths = swags.map(s =>
        `<path d="M ${s.x0} ${s.y0} Q ${s.cx} ${s.cy} ${s.x1} ${s.y1}" fill="none" stroke="#574639" stroke-width="1.6" stroke-linecap="round"/>` +
        `<path d="M ${s.x0} ${s.y0 + 1} Q ${s.cx} ${s.cy + 3} ${s.x1} ${s.y1 + 1}" fill="none" stroke="rgba(214,184,152,0.34)" stroke-width="0.9" stroke-linecap="round"/>`
    ).join('');
    let bulbIdx = 0;
    const bulbs = swags.map(s => {
        const items = [];
        for (let i = 1; i <= s.count; i++) {
            const t = i / (s.count + 1);
            const mt = 1 - t;
            const x = mt * mt * s.x0 + 2 * mt * t * s.cx + t * t * s.x1;
            const y = mt * mt * s.y0 + 2 * mt * t * s.cy + t * t * s.y1;
            const drop = 4 + (bulbIdx % 3) * 2.2;
            const by = y + drop + 5.2;
            const color = palette[bulbIdx % palette.length];
            items.push(
                `<g>` +
                `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="${(y + drop).toFixed(1)}" stroke="#4D3E32" stroke-width="1.1"/>` +
                `<rect x="${(x - 2.2).toFixed(1)}" y="${(y + drop - 0.6).toFixed(1)}" width="4.4" height="3.6" rx="0.9" fill="#3A2F26"/>` +
                `<circle cx="${x.toFixed(1)}" cy="${by.toFixed(1)}" r="26" fill="${color.glow}" class="moving-bulb-halo ${color.grp}"/>` +
                `<ellipse cx="${x.toFixed(1)}" cy="${by.toFixed(1)}" rx="3.4" ry="5.0" fill="${color.core}" class="moving-bulb-core ${color.grp}"/>` +
                `<ellipse cx="${(x - 1.0).toFixed(1)}" cy="${(by - 1.6).toFixed(1)}" rx="1.1" ry="1.6" fill="rgba(255,255,255,0.78)"/>` +
                `</g>`
            );
            bulbIdx++;
        }
        return items.join('');
    }).join('');

    const peaks = swags.slice(0, -1).map(s => ({ x: s.x1, y: s.y1 }));
    const hollyClasps = `<g class="moving-holly-clasps" style="filter: drop-shadow(0 2px 3px rgba(0,0,0,0.58)) drop-shadow(0 0 6px rgba(212,175,95,0.28));">` +
        peaks.map((p, idx) => {
            // Center berry cluster (90, 34) on peak (p.x, p.y); rotate ~-30deg so both scalloped gold leaves fan symmetrically downward
            const angle = idx % 2 === 0 ? -30 : -28;
            return `<use href="#${prefix}HollyClasp" transform="translate(${p.x}, ${p.y}) scale(0.28) rotate(${angle}) translate(-90, -34)"/>`;
        }).join('') +
        `</g>`;

    return `<svg class="w-full h-full block" viewBox="0 0 1440 100" preserveAspectRatio="xMidYMin slice" xmlns="http://www.w3.org/2000/svg">` +
        `<defs>` +
        `<radialGradient id="${prefix}GlowRed" cx="50%" cy="50%" r="50%">` +
        `<stop offset="0%" stop-color="#FF3B3B" stop-opacity="0.58"/>` +
        `<stop offset="22%" stop-color="#FF3B3B" stop-opacity="0.30"/>` +
        `<stop offset="48%" stop-color="#FF3B3B" stop-opacity="0.10"/>` +
        `<stop offset="74%" stop-color="#FF3B3B" stop-opacity="0.025"/>` +
        `<stop offset="100%" stop-color="#FF3B3B" stop-opacity="0"/>` +
        `</radialGradient>` +
        `<radialGradient id="${prefix}BulbRed" cx="50%" cy="40%" r="60%">` +
        `<stop offset="0%" stop-color="#FFF2F2"/>` +
        `<stop offset="50%" stop-color="#FF3B3B"/>` +
        `<stop offset="100%" stop-color="#B80F1E"/>` +
        `</radialGradient>` +
        `<radialGradient id="${prefix}GlowGreen" cx="50%" cy="50%" r="50%">` +
        `<stop offset="0%" stop-color="#22E568" stop-opacity="0.58"/>` +
        `<stop offset="22%" stop-color="#22E568" stop-opacity="0.30"/>` +
        `<stop offset="48%" stop-color="#22E568" stop-opacity="0.10"/>` +
        `<stop offset="74%" stop-color="#22E568" stop-opacity="0.025"/>` +
        `<stop offset="100%" stop-color="#22E568" stop-opacity="0"/>` +
        `</radialGradient>` +
        `<radialGradient id="${prefix}BulbGreen" cx="50%" cy="40%" r="60%">` +
        `<stop offset="0%" stop-color="#F2FFF6"/>` +
        `<stop offset="50%" stop-color="#22E568"/>` +
        `<stop offset="100%" stop-color="#0E8F3E"/>` +
        `</radialGradient>` +
        `<radialGradient id="${prefix}GlowGold" cx="50%" cy="50%" r="50%">` +
        `<stop offset="0%" stop-color="#FFD447" stop-opacity="0.58"/>` +
        `<stop offset="22%" stop-color="#FFD447" stop-opacity="0.30"/>` +
        `<stop offset="48%" stop-color="#FFD447" stop-opacity="0.10"/>` +
        `<stop offset="74%" stop-color="#FFD447" stop-opacity="0.025"/>` +
        `<stop offset="100%" stop-color="#FFD447" stop-opacity="0"/>` +
        `</radialGradient>` +
        `<radialGradient id="${prefix}BulbGold" cx="50%" cy="40%" r="60%">` +
        `<stop offset="0%" stop-color="#FFFFFF"/>` +
        `<stop offset="50%" stop-color="#FFD84D"/>` +
        `<stop offset="100%" stop-color="#D98E04"/>` +
        `</radialGradient>` +
        `<radialGradient id="${prefix}GlowBlue" cx="50%" cy="50%" r="50%">` +
        `<stop offset="0%" stop-color="#38B6FF" stop-opacity="0.58"/>` +
        `<stop offset="22%" stop-color="#38B6FF" stop-opacity="0.30"/>` +
        `<stop offset="48%" stop-color="#38B6FF" stop-opacity="0.10"/>` +
        `<stop offset="74%" stop-color="#38B6FF" stop-opacity="0.025"/>` +
        `<stop offset="100%" stop-color="#38B6FF" stop-opacity="0"/>` +
        `</radialGradient>` +
        `<radialGradient id="${prefix}BulbBlue" cx="50%" cy="40%" r="60%">` +
        `<stop offset="0%" stop-color="#F0F8FF"/>` +
        `<stop offset="50%" stop-color="#38B6FF"/>` +
        `<stop offset="100%" stop-color="#0D6CE0"/>` +
        `</radialGradient>` +
        `<linearGradient id="${prefix}HollyLeafLeft" x1="12" y1="26" x2="78" y2="90" gradientUnits="userSpaceOnUse">` +
        `<stop offset="0%" stop-color="#FFF3CE"/>` +
        `<stop offset="35%" stop-color="#E8C472"/>` +
        `<stop offset="72%" stop-color="#C39642"/>` +
        `<stop offset="100%" stop-color="#966E26"/>` +
        `</linearGradient>` +
        `<linearGradient id="${prefix}HollyLeafRight" x1="68" y1="44" x2="116" y2="118" gradientUnits="userSpaceOnUse">` +
        `<stop offset="0%" stop-color="#FCEFC6"/>` +
        `<stop offset="38%" stop-color="#E0BA65"/>` +
        `<stop offset="75%" stop-color="#B98C39"/>` +
        `<stop offset="100%" stop-color="#8C6522"/>` +
        `</linearGradient>` +
        `<radialGradient id="${prefix}HollyBerryFront" cx="35%" cy="30%" r="70%">` +
        `<stop offset="0%" stop-color="#FFFBE8"/>` +
        `<stop offset="28%" stop-color="#F6DA8E"/>` +
        `<stop offset="68%" stop-color="#CE9F47"/>` +
        `<stop offset="100%" stop-color="#946B22"/>` +
        `</radialGradient>` +
        `<radialGradient id="${prefix}HollyBerryBack" cx="38%" cy="32%" r="70%">` +
        `<stop offset="0%" stop-color="#FDF0C4"/>` +
        `<stop offset="35%" stop-color="#E3BC67"/>` +
        `<stop offset="75%" stop-color="#B88B36"/>` +
        `<stop offset="100%" stop-color="#855E1C"/>` +
        `</radialGradient>` +
        `<linearGradient id="${prefix}HollyStroke" x1="10" y1="10" x2="118" y2="118" gradientUnits="userSpaceOnUse">` +
        `<stop offset="0%" stop-color="#9E762C"/>` +
        `<stop offset="50%" stop-color="#7B581B"/>` +
        `<stop offset="100%" stop-color="#5E4212"/>` +
        `</linearGradient>` +
        `<linearGradient id="${prefix}HollyVein" x1="0%" y1="0%" x2="100%" y2="100%">` +
        `<stop offset="0%" stop-color="#6F4F18"/>` +
        `<stop offset="100%" stop-color="#9A722B"/>` +
        `</linearGradient>` +
        `<g id="${prefix}HollyClasp" fill="none">` +
        `<path d="M68 35 C56 36, 47 33, 39 27 C39 40, 31 50, 17 53 C23 63, 21 74, 10 83 C23 82, 31 85, 36 93 C44 82, 56 76, 68 74 C70 63, 73 53, 78 44 Z" fill="url(#${prefix}HollyLeafLeft)" stroke="url(#${prefix}HollyStroke)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>` +
        `<path d="M64 41 C53 42, 46 39, 41 34 C40 45, 33 54, 22 57 C27 65, 25 73, 18 79" stroke="#FFF6D8" stroke-opacity="0.45" stroke-width="1.6" stroke-linecap="round" fill="none"/>` +
        `<path d="M68 43 Q50 53, 33 67" stroke="url(#${prefix}HollyVein)" stroke-width="3.2" stroke-linecap="round" fill="none"/>` +
        `<path d="M77 45 C69 57, 67 71, 75 81 C69 87, 65 93, 62 98 C73 102, 81 110, 86 120 C92 108, 101 101, 114 98 C107 88, 108 75, 117 65 C107 62, 101 55, 100 46 Z" fill="url(#${prefix}HollyLeafRight)" stroke="url(#${prefix}HollyStroke)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>` +
        `<path d="M100 53 C101 60, 106 65, 112 68 C105 76, 104 87, 109 95 C99 98, 92 104, 87 113" stroke="#FFF6D8" stroke-opacity="0.42" stroke-width="1.6" stroke-linecap="round" fill="none"/>` +
        `<path d="M88 53 Q86 74, 87 95" stroke="url(#${prefix}HollyVein)" stroke-width="3.2" stroke-linecap="round" fill="none"/>` +
        `<circle cx="101" cy="23" r="14" fill="url(#${prefix}HollyBerryBack)" stroke="url(#${prefix}HollyStroke)" stroke-width="2.6"/>` +
        `<path d="M96 15.5 A8 8 0 0 1 106 16" stroke="#FFF9E6" stroke-opacity="0.65" stroke-width="2" stroke-linecap="round" fill="none"/>` +
        `<circle cx="95" cy="41" r="15.5" fill="url(#${prefix}HollyBerryBack)" stroke="url(#${prefix}HollyStroke)" stroke-width="2.6"/>` +
        `<path d="M91 33 A9 9 0 0 1 103 36" stroke="#FFF9E6" stroke-opacity="0.6" stroke-width="2" stroke-linecap="round" fill="none"/>` +
        `<circle cx="80" cy="30" r="16" fill="url(#${prefix}HollyBerryFront)" stroke="url(#${prefix}HollyStroke)" stroke-width="2.6"/>` +
        `<path d="M72.5 23 A9.5 9.5 0 0 1 83.5 20.5" stroke="#FFFDF2" stroke-opacity="0.82" stroke-width="2.4" stroke-linecap="round" fill="none"/>` +
        `</g>` +
        `</defs>` +
        wirePaths + bulbs + hollyClasps +
        `</svg>`;
}

const _SUA_MOVE_LIGHTS_SVG = _buildMovingLightsSvg('sua');
const _SUA_MOVE_MODAL_LIGHTS_SVG = _buildMovingLightsSvg('suaModal');

const MOVING_BANNER_HTML = `
<!-- SUA GLOW "We've Had A Little Work Done" Dark Espresso Studio Relocation Banner -->
<section id="moving-announcement" aria-labelledby="moving-announcement-heading" class="animate-on-scroll moving-banner-studio relative bg-[#1E1A17] text-[#FAF6F0] overflow-hidden border-y border-[#AA987C]/30">
    <!-- Warm Studio Lighting Layers -->
    <div class="moving-studio-glow absolute inset-0 pointer-events-none" aria-hidden="true"></div>
    <div class="moving-studio-rays absolute inset-0 pointer-events-none" aria-hidden="true"></div>

    <!-- Full-Width Draping Christmas String Lights -->
    <div class="moving-lights-garland absolute top-0 left-0 right-0 h-[82px] sm:h-[92px] lg:h-[100px] z-20 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        ${_SUA_MOVE_LIGHTS_SVG}
    </div>

    <!-- Balanced Two-Tier Content Container (matches #hero max-w-7xl mx-auto px-6 left margin) -->
    <div class="relative z-10 w-full max-w-7xl mx-auto px-6 pt-12 pb-8 sm:pt-14 sm:pb-10 lg:pt-14 lg:pb-8 xl:pt-16 xl:pb-9">
        <!-- Top Band: Editorial Copy + Enlarged Matched-Height Team Cutout resting on the HR line -->
        <div class="grid grid-cols-1 lg:grid-cols-12 lg:items-end gap-6 lg:gap-6 xl:gap-8">
            <!-- Right Team Photo Column (top on mobile/tablet, enlarged right on desktop) -->
            <div class="order-1 lg:order-2 lg:col-span-7 relative w-full pointer-events-none select-none">
                <div class="relative w-full xl:w-[106%] xl:-mr-6">
                    <picture class="block w-full flex items-end justify-center lg:justify-end">
                        <source type="image/avif"
                            srcset="assets/moving-banner-team-768.avif 768w, assets/moving-banner-team-1200.avif 1200w, assets/moving-banner-team.avif 1774w"
                            sizes="(min-width: 1280px) 780px, (min-width: 1024px) 58vw, 100vw">
                        <source type="image/webp"
                            srcset="assets/moving-banner-team-768.webp 768w, assets/moving-banner-team-1200.webp 1200w, assets/moving-banner-team.webp 1774w"
                            sizes="(min-width: 1280px) 780px, (min-width: 1024px) 58vw, 100vw">
                        <img src="assets/moving-banner-team.webp"
                            alt="SUA GLOW medical aesthetics team in Santa hats and sunglasses with moving boxes and wrapped clinic devices celebrating our new Carrollton clinic"
                            width="1774" height="887"
                            loading="lazy" decoding="async"
                            class="moving-anim moving-reveal-photo moving-team-mask relative z-10 w-full max-w-[680px] mx-auto lg:mx-0 lg:max-w-none h-auto object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)]">
                    </picture>
                </div>
            </div>

            <!-- Left Editorial Story Column -->
            <div class="order-2 lg:order-1 lg:col-span-5 pb-2 lg:pb-7 xl:pb-8 text-left">
                <div class="mb-3.5 moving-anim moving-reveal-pill moving-delay-1">
                    <span class="moving-opening-pill inline-flex items-center px-3.5 sm:px-4 py-1.5 rounded-full font-heading text-[10.5px] sm:text-xs font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.18em]">
                        <span class="sr-only">${_SUA_MOVE_PILL_TEXT}</span>
                        <span class="moving-pill-track relative z-10 inline-flex items-center" aria-hidden="true">${_SUA_MOVE_PILL_CHARS}</span>
                    </span>
                </div>

                <h2 id="moving-announcement-heading" class="heading-wide text-[2.15rem] sm:text-[2.6rem] lg:text-[2.5rem] xl:text-[3.05rem] text-[#FAF6F0] leading-[1.06] font-light tracking-[0.12em] mb-3 moving-anim moving-reveal-headline moving-delay-2">
                    WE&rsquo;VE HAD<br>
                    A LITTLE<br>
                    <span class="italic text-[#E8D6BC]">WORK DONE.</span>
                </h2>

                <p class="font-body text-base sm:text-[1.125rem] xl:text-[1.2rem] font-semibold normal-case text-[#E6CDA3] leading-snug tracking-normal mb-2 moving-anim moving-reveal-slide moving-delay-3">
                    Relax, chingu (friend). It&rsquo;s just a new clinic.
                </p>

                <div class="space-y-1.5 max-w-[42ch] moving-anim moving-reveal-up moving-delay-4">
                    <p class="font-body text-sm sm:text-[0.9375rem] text-[#FAF6F0]/85 leading-relaxed">
                        Santa brought us a little extra square footage this year. More room. More K-Beauty. More reasons to skip that flight to Seoul.
                    </p>
                    <p class="font-body text-xs sm:text-[0.8125rem] font-medium text-[#D8C3A4] tracking-wide">
                        We&rsquo;re 2 minutes away &middot; Unpacking January 4, 2027.
                    </p>
                </div>
            </div>
        </div>

        <!-- Full-Width HR Divider + Horizontal Bottom Bar -->
        <div class="border-t border-[#D6C2A3]/25 pt-5 lg:pt-6">
            <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 lg:gap-8">
                <!-- Left Horizontal Info Cluster: Address | Phone -->
                <div class="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 moving-anim moving-reveal-address moving-delay-5">
                    <address class="not-italic">
                        <a href="${_SUA_MOVE_DIR_NEW}" target="_blank" rel="noopener noreferrer"
                            aria-label="Get directions to SUA GLOW, 1428 W Hebron Pkwy, Ste 120, Carrollton, TX 75010"
                            class="group inline-flex items-center gap-3 rounded-xl py-1 -ml-1 px-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFAB22] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1A17]">
                            <span class="moving-pin-badge relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#332B24] border border-[#D6C2A3]/35 text-[#E8D2AE] shrink-0 group-hover:bg-[#AA987C] group-hover:text-[#1A1613] transition-colors">
                                <i data-lucide="map-pin" class="w-4 h-4" aria-hidden="true"></i>
                            </span>
                            <span class="block leading-tight">
                                <span class="block font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-[#D6C2A3] mb-0.5">
                                    SUA GLOW
                                </span>
                                <span class="block font-body text-sm sm:text-[0.95rem] font-semibold text-[#FAF6F0] group-hover:text-[#FFEAA8] group-hover:underline underline-offset-4 transition-colors">
                                    1428 W Hebron Pkwy, Ste 120
                                </span>
                                <span class="block font-body text-xs text-[#D4C7B8] mt-0.5">
                                    Carrollton, TX 75010
                                </span>
                            </span>
                        </a>
                    </address>

                    <span class="hidden sm:block h-10 w-px bg-[#D6C2A3]/25 shrink-0" aria-hidden="true"></span>

                    <div class="pl-12 sm:pl-0 leading-tight">
                        <a href="tel:${_SUA_MOVE_PHONE}" aria-label="Call SUA GLOW at ${_SUA_MOVE_PHONE}"
                            class="inline-block font-body text-sm sm:text-[0.95rem] font-semibold text-[#FAF6F0] hover:text-[#FFEAA8] underline decoration-[#D6C2A3]/55 underline-offset-4 transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFAB22] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1A17]">
                            ${_SUA_MOVE_PHONE}
                        </a>
                        <p class="font-body text-xs text-[#D4C7B8] mt-0.5">Same digits.</p>
                    </div>
                </div>

                <!-- Right Horizontal CTA Cluster -->
                <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                    <a href="${_SUA_MOVE_DIR_NEW}" target="_blank" rel="noopener noreferrer"
                        class="btn-primary moving-banner-btn-primary moving-anim moving-reveal-cta moving-delay-6 w-full sm:w-auto">
                        GET DIRECTIONS <span aria-hidden="true">&#8599;</span>
                    </a>
                    <a href="${_SUA_MOVE_BOOK}" target="_blank" rel="noopener noreferrer"
                        class="btn-secondary moving-banner-btn-secondary moving-anim moving-reveal-cta moving-delay-7 w-full sm:w-auto">
                        BOOK YOUR GLOW
                    </a>
                </div>
            </div>

            <!-- Closing Reassurance Line -->
            <p class="mt-4 lg:mt-3.5 font-body text-xs sm:text-[0.8125rem] text-[#CFC1B0] tracking-wide leading-relaxed text-left lg:text-right moving-anim moving-reveal-fade moving-delay-8">
                Same team. Same Seoul. Bigger glow.
            </p>
        </div>
    </div>
</section>
`;

const MOVING_MODAL_HTML = `
<!-- SUA GLOW Front-Page Relocation Announcement Entry Modal -->
<div id="moving-announcement-modal" role="dialog" aria-modal="true" aria-labelledby="moving-modal-heading" aria-describedby="moving-modal-desc"
    class="fixed inset-0 flex items-center justify-center p-3 sm:p-6 bg-[#0B0A09]/80 backdrop-blur-md">
    <div class="moving-modal-panel moving-banner-studio relative w-full max-w-5xl max-h-[92dvh] overflow-y-auto rounded-[1.5rem] sm:rounded-[1.75rem] bg-[#1E1A17] text-[#FAF6F0] border border-[#D6C2A3]/40 shadow-[0_32px_90px_rgba(0,0,0,0.82)]">
        <!-- Warm Studio Lighting Layers -->
        <div class="moving-studio-glow absolute inset-0 pointer-events-none" aria-hidden="true"></div>
        <div class="moving-studio-rays absolute inset-0 pointer-events-none" aria-hidden="true"></div>

        <!-- Full-Width Draping Christmas String Lights -->
        <div class="moving-lights-garland absolute top-0 left-0 right-0 h-[68px] sm:h-[82px] lg:h-[90px] z-20 pointer-events-none select-none overflow-hidden" aria-hidden="true">
            ${_SUA_MOVE_MODAL_LIGHTS_SVG}
        </div>

        <!-- High-Visibility Top-Right Close Button -->
        <button type="button" data-close-moving-modal aria-label="Close announcement and enter site"
            class="moving-modal-close absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-30 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1E1A17]/90 hover:bg-[#AA987C] text-[#FAF6F0] hover:text-[#1A1613] border border-[#D6C2A3]/55 shadow-lg backdrop-blur-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFAB22]">
            <i data-lucide="x" class="w-5 h-5" aria-hidden="true"></i>
        </button>

        <!-- Two-Tier Modal Content Container -->
        <div class="relative z-10 w-full px-5 pt-11 pb-5 sm:px-8 sm:pt-12 sm:pb-6 lg:px-10 lg:pt-12 lg:pb-7">
            <div class="grid grid-cols-1 lg:grid-cols-12 lg:items-end gap-4 sm:gap-5 lg:gap-6">
                <!-- Right Team Photo Column (top on mobile/tablet, right on desktop) -->
                <div class="order-1 lg:order-2 lg:col-span-7 relative w-full pointer-events-none select-none">
                    <picture class="block w-full flex items-end justify-center lg:justify-end">
                        <source type="image/avif"
                            srcset="assets/moving-banner-team-768.avif 768w, assets/moving-banner-team-1200.avif 1200w, assets/moving-banner-team.avif 1774w"
                            sizes="(min-width: 1024px) 580px, 92vw">
                        <source type="image/webp"
                            srcset="assets/moving-banner-team-768.webp 768w, assets/moving-banner-team-1200.webp 1200w, assets/moving-banner-team.webp 1774w"
                            sizes="(min-width: 1024px) 580px, 92vw">
                        <img src="assets/moving-banner-team.webp"
                            alt="SUA GLOW medical aesthetics team in Santa hats and sunglasses with moving boxes and wrapped clinic devices celebrating our new Carrollton clinic"
                            width="1774" height="887"
                            loading="eager" fetchpriority="high" decoding="async"
                            class="moving-anim moving-reveal-photo moving-team-mask relative z-10 w-full max-w-[460px] mx-auto lg:mx-0 lg:max-w-none h-auto object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)]">
                    </picture>
                </div>

                <!-- Left Editorial Story Column -->
                <div class="order-2 lg:order-1 lg:col-span-5 pb-1 lg:pb-4 text-left">
                    <div class="mb-3 moving-anim moving-reveal-pill moving-delay-1">
                        <span class="moving-opening-pill inline-flex items-center px-3.5 sm:px-4 py-1.5 rounded-full font-heading text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em]">
                            <span class="sr-only">${_SUA_MOVE_PILL_TEXT}</span>
                            <span class="moving-pill-track relative z-10 inline-flex items-center" aria-hidden="true">${_SUA_MOVE_PILL_CHARS}</span>
                        </span>
                    </div>

                    <h2 id="moving-modal-heading" class="heading-wide text-[1.75rem] sm:text-[2.2rem] lg:text-[2.3rem] xl:text-[2.6rem] text-[#FAF6F0] leading-[1.06] font-light tracking-[0.12em] mb-2.5 moving-anim moving-reveal-headline moving-delay-2">
                        WE&rsquo;VE HAD<br>
                        A LITTLE<br>
                        <span class="italic text-[#E8D6BC]">WORK DONE.</span>
                    </h2>

                    <p class="font-body text-[0.95rem] sm:text-[1.05rem] font-semibold normal-case text-[#E6CDA3] leading-snug tracking-normal mb-2 moving-anim moving-reveal-slide moving-delay-3">
                        Relax, chingu (friend). It&rsquo;s just a new clinic.
                    </p>

                    <div id="moving-modal-desc" class="space-y-1.5 max-w-[40ch] moving-anim moving-reveal-up moving-delay-4">
                        <p class="font-body text-[0.84rem] sm:text-[0.9rem] text-[#FAF6F0]/85 leading-relaxed">
                            Santa brought us a little extra square footage this year. More room. More K-Beauty. More reasons to skip that flight to Seoul.
                        </p>
                        <p class="font-body text-xs sm:text-[0.8125rem] font-medium text-[#D8C3A4] tracking-wide">
                            We&rsquo;re 2 minutes away &middot; Unpacking January 4, 2027.
                        </p>
                    </div>
                </div>
            </div>

            <!-- Full-Width HR Divider + Horizontal Bottom Bar -->
            <div class="border-t border-[#D6C2A3]/25 pt-4 lg:pt-5 mt-3 lg:mt-1">
                <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-6">
                    <!-- Left Horizontal Info Cluster: Address | Phone -->
                    <div class="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5 moving-anim moving-reveal-address moving-delay-5">
                        <address class="not-italic">
                            <a href="${_SUA_MOVE_DIR_NEW}" target="_blank" rel="noopener noreferrer"
                                aria-label="Get directions to SUA GLOW, 1428 W Hebron Pkwy, Ste 120, Carrollton, TX 75010"
                                class="group inline-flex items-center gap-3 rounded-xl py-1 -ml-1 px-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFAB22] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1A17]">
                                <span class="moving-pin-badge relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#332B24] border border-[#D6C2A3]/35 text-[#E8D2AE] shrink-0 group-hover:bg-[#AA987C] group-hover:text-[#1A1613] transition-colors">
                                    <i data-lucide="map-pin" class="w-4 h-4" aria-hidden="true"></i>
                                </span>
                                <span class="block leading-tight">
                                    <span class="block font-heading text-[10px] font-bold uppercase tracking-[0.22em] text-[#D6C2A3] mb-0.5">
                                        SUA GLOW
                                    </span>
                                    <span class="block font-body text-sm sm:text-[0.95rem] font-semibold text-[#FAF6F0] group-hover:text-[#FFEAA8] group-hover:underline underline-offset-4 transition-colors">
                                        1428 W Hebron Pkwy, Ste 120
                                    </span>
                                    <span class="block font-body text-xs text-[#D4C7B8] mt-0.5">
                                        Carrollton, TX 75010
                                    </span>
                                </span>
                            </a>
                        </address>

                        <span class="hidden sm:block h-10 w-px bg-[#D6C2A3]/25 shrink-0" aria-hidden="true"></span>

                        <div class="pl-12 sm:pl-0 leading-tight">
                            <a href="tel:${_SUA_MOVE_PHONE}" aria-label="Call SUA GLOW at ${_SUA_MOVE_PHONE}"
                                class="inline-block font-body text-sm sm:text-[0.95rem] font-semibold text-[#FAF6F0] hover:text-[#FFEAA8] underline decoration-[#D6C2A3]/55 underline-offset-4 transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFAB22] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1A17]">
                                ${_SUA_MOVE_PHONE}
                            </a>
                            <p class="font-body text-xs text-[#D4C7B8] mt-0.5">Same digits.</p>
                        </div>
                    </div>

                    <!-- Right Horizontal CTA Cluster -->
                    <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
                        <a href="${_SUA_MOVE_DIR_NEW}" target="_blank" rel="noopener noreferrer"
                            class="btn-primary moving-banner-btn-primary moving-anim moving-reveal-cta moving-delay-6 w-full sm:w-auto">
                            GET DIRECTIONS <span aria-hidden="true">&#8599;</span>
                        </a>
                        <a href="${_SUA_MOVE_BOOK}" target="_blank" rel="noopener noreferrer"
                            class="btn-secondary moving-banner-btn-secondary moving-anim moving-reveal-cta moving-delay-7 w-full sm:w-auto">
                            BOOK YOUR GLOW
                        </a>
                    </div>
                </div>

                <!-- Closing Reassurance & Explicit Enter-Site Button -->
                <div class="mt-4 pt-3.5 border-t border-[#D6C2A3]/15 flex flex-col sm:flex-row items-center justify-between gap-3 moving-anim moving-reveal-fade moving-delay-8">
                    <p class="font-body text-xs sm:text-[0.8125rem] text-[#CFC1B0] tracking-wide leading-relaxed">
                        Same team. Same Seoul. Bigger glow.
                    </p>
                    <button type="button" data-close-moving-modal
                        class="moving-modal-close w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full border border-[#D6C2A3]/45 bg-[#2A231E]/85 hover:bg-[#AA987C] text-[#FAF6F0] hover:text-[#1A1613] font-heading text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFAB22]">
                        Continue to Site
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>
`;
