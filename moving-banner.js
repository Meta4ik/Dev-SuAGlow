// SUA Glow "We're Moving" Map-Background Announcement Banner Component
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

const MOVING_BANNER_HTML = `
<!-- SUA GLOW "We're Moving" Real Area Map Banner -->
<section id="moving-announcement" data-nav-theme="dark" class="relative py-20 md:py-24 px-6 md:px-12 bg-[#131619] text-white overflow-hidden border-y border-[#AA987C]/30">
    <!-- Real Carrollton / W Hebron Pkwy & SH-121 Map Background (exact center = 1428 W Hebron Pkwy, Suite 120) -->
    <img src="assets/moving-map-bg.webp" alt="" aria-hidden="true"
        class="absolute inset-0 w-full h-full object-cover object-center opacity-95 pointer-events-none select-none">

    <!-- Luxury Obsidian Vignette (keeps center map crisp & bright while ensuring text contrast) -->
    <div class="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#131619]/92 via-[#131619]/28 to-[#131619]/82" aria-hidden="true"></div>
    <div class="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#131619]/60 via-transparent to-[#131619]/70" aria-hidden="true"></div>

    <!-- Animated Top & Bottom Gold Light Beams -->
    <div class="moving-border-beam moving-border-beam-top" aria-hidden="true"></div>
    <div class="moving-border-beam moving-border-beam-bottom" aria-hidden="true"></div>

    <!-- Live Pulsing Gold Location Pin locked directly on 1428 W Hebron Pkwy, Suite 120 (50%, 50%) -->
    <div class="hidden lg:flex flex-col items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none" aria-hidden="true">
        <div class="relative flex items-center justify-center w-12 h-12">
            <span class="animate-ping absolute inline-flex h-12 w-12 rounded-full bg-[#E5B94C]/45"></span>
            <span class="absolute inline-flex h-7 w-7 rounded-full bg-[#E5B94C]/25 border border-[#F5D37A]/70"></span>
            <span class="relative inline-flex h-3.5 w-3.5 rounded-full bg-[#FFF5C8] shadow-[0_0_16px_4px_rgba(229,185,76,0.95)]"></span>
        </div>
        <span class="mt-1 px-2.5 py-0.5 rounded-full bg-[#131619]/90 border border-[#E5B94C]/55 text-[8.5px] font-heading font-bold uppercase tracking-[0.2em] text-[#F5D37A] whitespace-nowrap shadow-[0_4px_14px_rgba(0,0,0,0.65)]">
            SUA GLOW &middot; Ste 120
        </span>
    </div>

    <!-- Content Grid (Center column intentionally open on desktop so map & pin shine through) -->
    <div class="max-w-7xl mx-auto relative z-20">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            <!-- Left Editorial Headline Column -->
            <div class="lg:col-span-5 space-y-6 animate-on-scroll fade-right text-center lg:text-left">
                <div class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#E5B94C]/45 bg-[#131619]/75 backdrop-blur-sm">
                    <span class="relative flex h-2 w-2 shrink-0">
                        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F5D37A] opacity-75"></span>
                        <span class="relative inline-flex rounded-full h-2 w-2 bg-[#E5B94C]"></span>
                    </span>
                    <span class="font-heading text-[10px] font-bold uppercase tracking-[0.26em] text-[#F5D37A]">
                        New Location &middot; Carrollton, TX
                    </span>
                </div>

                <h2 class="heading-wide text-3xl sm:text-4xl md:text-[2.75rem] text-white leading-[1.12] font-light [text-wrap:balance] drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
                    We&rsquo;re Moving<br>
                    <span class="moving-gold-shimmer font-heading font-bold tracking-[0.06em]">To Our New Studio</span>
                </h2>

                <p class="font-body text-sm sm:text-base font-light text-white/85 leading-relaxed max-w-md mx-auto lg:mx-0 drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
                    Just minutes away on W Hebron Pkwy &mdash; same physician-guided K-Beauty care, same phone number, brand-new sanctuary.
                </p>

                <div class="pt-1 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3.5">
                    <a href="${_SUA_MOVE_DIR}" target="_blank" rel="noopener noreferrer" class="btn-primary inline-flex items-center gap-2">
                        <i data-lucide="navigation" class="w-4 h-4"></i>
                        Get Directions
                    </a>
                    <a href="${_SUA_MOVE_BOOK}" target="_blank" rel="noopener noreferrer" class="btn-outline-white inline-flex items-center gap-2 bg-[#131619]/50 backdrop-blur-sm">
                        Book Your Visit
                    </a>
                </div>
            </div>

            <!-- Open Map Window (desktop center) -->
            <div class="hidden lg:block lg:col-span-3" aria-hidden="true"></div>

            <!-- Right Crisp Square Address Box -->
            <div class="lg:col-span-4 animate-on-scroll fade-left delay-100">
                <div class="glow-card rounded-2xl p-6 sm:p-7 bg-[#131619]/90 backdrop-blur-md border border-[#E5B94C]/45 shadow-[0_24px_60px_rgba(0,0,0,0.65)]" style="--glow-color: #E5B94C;">
                    <div class="flex items-center gap-2 mb-3">
                        <i data-lucide="map-pin" class="w-4 h-4 text-[#F5D37A] shrink-0"></i>
                        <p class="font-heading text-[10px] font-bold uppercase tracking-[0.26em] text-[#E5B94C]">
                            New Clinic Address
                        </p>
                    </div>

                    <p class="font-heading font-bold text-xl sm:text-[1.4rem] tracking-wide leading-snug new-address-glow">
                        ${_SUA_MOVE_STREET}
                    </p>
                    <p class="font-body text-sm text-white/80 mt-1">
                        ${_SUA_MOVE_CSZ}
                    </p>

                    <div class="mt-4">
                        <button type="button" data-copy-moving-address="${_SUA_MOVE_FULL}"
                            class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-heading font-bold uppercase tracking-[0.18em] bg-white/5 hover:bg-[#E5B94C]/20 text-white/90 hover:text-[#FFF8E1] border border-white/15 hover:border-[#E5B94C]/55 transition-all cursor-pointer">
                            <i data-lucide="copy" class="w-3.5 h-3.5 text-[#F5D37A]"></i>
                            <span data-copy-label>Copy Address</span>
                        </button>
                    </div>

                    <div class="mt-5 pt-4 border-t border-white/10 grid grid-cols-2 gap-4 text-xs">
                        <div>
                            <p class="font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-white/45 mb-1">Phone</p>
                            <a href="tel:${_SUA_MOVE_PHONE}" class="font-body font-medium text-white hover:text-[#F5D37A] transition-colors whitespace-nowrap">
                                ${_SUA_MOVE_PHONE}
                            </a>
                        </div>
                        <div>
                            <p class="font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-white/45 mb-1">Hours</p>
                            <p class="font-body text-white/80 leading-relaxed whitespace-nowrap">
                                Mon&ndash;Fri 9:30&ndash;5:00<br>
                                Sat 9:30&ndash;1:00
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Subtle Map Attribution -->
    <span class="absolute bottom-2 right-3 z-20 text-[9px] font-body text-white/35 tracking-wide pointer-events-none select-none">
        Map &copy; Esri / OpenStreetMap
    </span>
</section>
`;
