/**
 * SUA Glow - January 2027 Specials Data Configuration
 * ---------------------------------------------------
 * Dedicated configuration for the January 2027 campaign:
 * "THE SUA GLOW JANUARY EDITION — NEW YEAR · NEW SPACE · NEW GLOW"
 *
 * Reconciles Kameron's Dec 24, 2026 draft copy with Sophia's Dec 26, 2026
 * pricing, package structure, taglines, and removal of the third-party ECM brand name.
 * Typos cleaned up from draft source.
 */

const MONTHLY_SPECIALS_CONFIG_JANUARY = {
    meta: {
        month: "January 2027",
        campaignLabel: "THE SUA GLOW JANUARY EDITION",
        title: "NEW YEAR · NEW SPACE · NEW GLOW",
        subtitle: "A NEW ERA OF K-BEAUTY. SUA GLOW HAS EXITED 2026.<br>FIND US AT OUR NEW LOCATION.",
        locationLabel: "NEW ADDRESS",
        locationBadge: "1428 W HEBRON PKWY, <span class='hidden sm:inline'>SUITE</span><span class='sm:hidden'>STE</span> 120 · CARROLLTON, TX 75010",
        locationUrl: "https://www.google.com/maps/dir/?api=1&destination=1428+W+Hebron+Pkwy,+Suite+120,+Carrollton,+TX+75010",
        glossaryNote: "Saehae (새해) means New Year in Korean — and ours comes with a serious glow-up.",
        badge: "LIMITED TIME | JANUARY NEW CLINIC EXCLUSIVES",
        heroImage: "assets/january-2027-hero-couple.jpg",
        heroText: "Hello Dallas! We upgraded our space. Now it's your skin's turn. Advanced Korean medical aesthetics, exciting new technology, and authentic Korean beauty experiences right here in Carrollton, TX.<br><br>To celebrate our big move, SUA GLOW is offering three exclusive Seoul-inspired skin-quality experiences to revitalize, brighten, and refresh your skin.<br><br><strong>New address. New year. Next-level K-Beauty.</strong>",
        heroCtaText: "BOOK YOUR 2027 SUA GLOW-UP",
        sectionTitle: "NEW CLINIC GLOW EXCLUSIVES",
        sectionSubtitle: "Three skin experiences. One beautiful new beginning.",
        bookingUrl: "https://suaglow.myaestheticrecord.com/online-booking/",
        validThrough: "Offers valid through January 31, 2027",
        footerPillars: "KOREAN-FOUNDED  •  PHYSICIAN-GUIDED  •  1428 W HEBRON PKWY, STE 120 · CARROLLTON, TX",
        terms: "*Offers valid through January 31, 2027. Consultation and clinical eligibility required. Package sessions are personalized by your SUA Glow provider based on individual skin goals. Offers cannot be combined with other promotions. Individual results may vary."
    },

    featuredSteps: [
        {
            step: 1,
            badge: "INNOVATE · REVITALIZE · ELEVATE · 60 MINUTES",
            title: "THE X FACTOR FACIAL",
            subtitle: "BILLIONS OF EXOSOMES. BIG GLOW ENERGY.",
            hook: "Texture Reset. Skin Repair. Refined Pores.",
            price: "$399",
            priceDetail: "PER SESSION · REGULAR $599 ($200 OFF) · 60 MINUTES",
            description: "Think you've experienced the best of K-Beauty? <em>Aniyo</em> (No!) — we're just getting started.<br><br>Featuring billions of exosomes, peptides, amino acids, and skin-nourishing ingredients, THE X FACTOR FACIAL brings advanced skincare innovation to the Korean glass skin experience. Inspired by Seoul's evolving approach to skin quality, it takes your glass skin ritual beyond the ordinary.<br><br><strong class='font-heading text-[11px] uppercase tracking-[0.2em] text-[#131619]'>YOUR SKIN. YOUR GLOW. YOUR X FACTOR.</strong>",
            featuresTitle: "NANOPARTICLES IN SKIN HEALTH",
            features: [
                "Advanced topical exosome technology",
                "Smoother-looking skin texture",
                "Intensive hydration & nourishment",
                "Dewy, radiant-looking skin"
            ],
            image: "assets/january-promo-x-factor-facial.jpg",
            imageAspect: "aspect-square",
            imagePosition: "object-center",
            ctaText: "BOOK YOUR X FACTOR FACIAL",
            tags: [
                "TEXTURE RESET",
                "SKIN REPAIR",
                "REFINED PORES",
                "EXOSOME SKINCARE",
                "GLASS SKIN HYDRATION"
            ],
            bookingUrl: "https://suaglow.myaestheticrecord.com/online-booking/"
        },
        {
            step: 2,
            badge: "BRIGHTEN · REFINE · EVEN TONE · LAUNCHING SPECIAL",
            title: "KOREAN PICO TONING LASER GLOW",
            subtitle: "THE ART OF KOREAN LASER TONING · FEATURING PICO MAJESTY",
            hook: "Brightening. Pore Refinement. Scar & Texture Renewal.",
            price: "$990",
            priceDetail: "LAUNCHING SPECIAL (>50% OFF) · 3 SESSIONS + 1 FREE PLA PEEL",
            description: "Your concealer deserves a day off. Dark spots weren't invited to 2027.<br><br>Discover our results-driven <strong>Pico ALL IN ONE</strong> launch package featuring <strong>PICO MAJESTY</strong> — precision Korean picosecond laser technology pairing Toning + MLA (for pore tightening &amp; acne scars) with soothing Tone Up LDM across three progressive sessions, plus a complimentary PLA Peel. Because in Seoul, the beauty goal isn't better makeup — it's better-looking skin.<br><br><strong class='font-heading text-[11px] uppercase tracking-[0.2em] text-[#131619]'>LESS CONCEALER. FEWER FILTERS. MORE CONFIDENCE.</strong>",
            stepsTitle: "YOUR PICO ALL IN ONE LAUNCH PACKAGE",
            stepItems: [
                {
                    num: "01",
                    title: "PICO MAJESTY TONING (× 3 SESSIONS)",
                    detail: "Targets stubborn dark spots, sunspots, post-acne pigmentation, and uneven tone."
                },
                {
                    num: "02",
                    title: "MLA FRACTIONAL PORE & SCAR REFINEMENT (× 3 SESSIONS)",
                    detail: "Precision MLA lens energy designed for visible pore tightening, acne scar renewal, and smoother texture."
                },
                {
                    num: "03",
                    title: "TONE UP LDM SOOTHING FINISH (× 3 SESSIONS)",
                    detail: "Dual-frequency Korean ultrasound to calm, hydrate, and amplify post-laser radiance."
                },
                {
                    num: "+",
                    title: "1 FREE PLA PEEL INCLUDED",
                    detail: "Complimentary Korean brightening peel included with your 3-session Pico launch package."
                }
            ],
            image: "assets/january-promo-pico-majesty.jpg",
            imageAspect: "aspect-square",
            imagePosition: "object-center",
            ctaText: "BOOK YOUR PICO GLOW",
            tags: [
                "BRIGHTENING",
                "PORE REFINEMENT",
                "SCAR & TEXTURE RENEWAL",
                "3 SESSIONS + FREE PLA PEEL",
                "PICO MAJESTY LASER"
            ],
            bookingUrl: "https://suaglow.myaestheticrecord.com/online-booking/"
        },
        {
            step: 3,
            badge: "NOURISH · REFRESH · ELEVATE",
            title: "THE ECM SKIN BOOSTER",
            subtitle: "KOREA'S #1 SKIN BOOSTER · 100% CUSTOM SUA SIGNATURE MIX · ONLY AT SUA GLOW",
            hook: "Refined Pores. Improved Elasticity. Natural Volume.",
            price: "$1,599",
            priceDetail: "2 SESSIONS · REGULAR $2,400 ($800 OFF)",
            description: "Glass skin was always just the beginning. Seoul's newest beauty conversation? Three little letters: <strong>ECM</strong>.<br><br>Think you know skin boosters? Think again, <em>chingu</em> (friend). Meet extracellular matrix (ECM) technology — Korea's #1 skin booster approach, delivered through our 100% custom <strong>SUA Signature Mix</strong> exclusive to SUA Glow. Because beautiful skin is about more than a temporary glow. Think <em>chok-chok</em> (dewy) — soft, supple, hydrated-looking skin.",
            featuresTitle: "BEYOND HYDRATION. BEYOND THE GLOW.",
            features: [
                "Skin hydration & nourishment",
                "Skin texture & smoothness",
                "Skin elasticity & suppleness",
                "Dewy, radiant-looking complexion",
                "Treatment areas: Forehead, under-eye, cheeks, perioral, neck, décolletage & hands"
            ],
            image: "assets/january-promo-ecm-booster.jpg",
            imagePosition: "object-center",
            ctaText: "DISCOVER YOUR ECM GLOW",
            tags: [
                "REFINED PORES",
                "IMPROVED ELASTICITY",
                "NATURAL VOLUME",
                "SUA SIGNATURE MIX",
                "2-SESSION PACKAGE"
            ],
            bookingUrl: "https://suaglow.myaestheticrecord.com/online-booking/"
        }
    ],

    brandPillars: [
        { icon: "award", title: "KOREAN-FOUNDED", subtitle: "Authentic K-Beauty" },
        { icon: "stethoscope", title: "PHYSICIAN-GUIDED", subtitle: "Dr. Adam Yang, MD" },
        { icon: "user-check", title: "KOREAN PA-C PROVIDER", subtitle: "Sophia Yang, PA-C" },
        { icon: "sparkles", title: "NEXT-GEN SEOUL TECH", subtitle: "Pico Majesty · Exosomes · ECM" },
        { icon: "map-pin", title: "NEW CARROLLTON HQ", subtitle: "1428 W Hebron Ste 120" }
    ]
};

if (typeof window !== 'undefined') {
    window.MONTHLY_SPECIALS_CONFIG_JANUARY = MONTHLY_SPECIALS_CONFIG_JANUARY;
}
