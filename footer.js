
// SUA Glow Footer Content
const _SUA_FOOTER_BIZ = (typeof window !== 'undefined' && window.SUA_BUSINESS_CONFIG) || {
    address: {
        street: '1428 W Hebron Pkwy, Suite 120',
        cityStateZip: 'Carrollton, TX 75010'
    },
    phone: '972-665-8737',
    maps: {
        embedUrl: 'https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1s1428+W+Hebron+Pkwy,+Suite+120,+Carrollton,+TX+75010',
        directionsUrl: 'https://www.google.com/maps/search/?api=1&query=1428+W+Hebron+Pkwy,+Suite+120,+Carrollton,+TX+75010'
    }
};

const FOOTER_HTML = `


<footer class="bg-near-black text-white py-20 px-10 border-t border-white/[0.05]">
    <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
            <div class="col-span-1 md:col-span-2 flex flex-col h-full">
                <h4 class="heading-wide text-xs tracking-[0.3em] mb-6 opacity-40">Location</h4>
                <div class="w-full grow min-h-[200px] rounded-lg overflow-hidden border border-white/10 opacity-80 hover:opacity-100 transition-opacity">
                    <iframe src="${_SUA_FOOTER_BIZ.maps.embedUrl}" title="SUA GLOW Location Map — 1428 W Hebron Pkwy, Suite 120, Carrollton, TX 75010" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>
            </div>
            <div>
                <h4 class="heading-wide text-xs tracking-[0.3em] mb-6 opacity-40">Contact</h4>
                <ul class="space-y-4 text-sm font-body text-white/70">
                    <li class="flex items-start gap-3">
                        <i data-lucide="map-pin" class="w-4 h-4 text-taupe shrink-0 mt-1"></i>
                        <a href="${_SUA_FOOTER_BIZ.maps.directionsUrl}" target="_blank" class="hover:text-taupe transition-colors">${_SUA_FOOTER_BIZ.address.street}<br>${_SUA_FOOTER_BIZ.address.cityStateZip}</a>
                    </li>
                    <li class="flex items-center gap-3">
                        <i data-lucide="phone" class="w-4 h-4 text-taupe shrink-0"></i>
                        <a href="tel:972-665-8737" class="hover:text-taupe transition-colors">972-665-8737</a>
                    </li>
                </ul>
            </div>
            <div>
                <h4 class="heading-wide text-xs tracking-[0.3em] mb-6 opacity-40">Connect</h4>
                <ul class="space-y-4 text-sm font-body text-white/70">
                    <li><a href="https://www.instagram.com/suaglowkbeauty" target="_blank" class="hover:text-taupe transition-colors flex items-center gap-2">
                        <svg class="w-4 h-4 text-taupe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg> Instagram</a>
                    </li>
                    <li><a href="https://www.facebook.com/suaglowkbeauty" target="_blank" class="hover:text-taupe transition-colors flex items-center gap-2">
                        <svg class="w-4 h-4 text-taupe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg> Facebook</a>
                    </li>
                    <li><a href="https://www.tiktok.com/@suaglowkbeauty_" target="_blank" class="hover:text-taupe transition-colors flex items-center gap-2">
                        <svg class="w-4 h-4 text-taupe fill-current" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2A74.62,74.62,0,1,0,252.27,350V3.06h87.9c4.27,24,20.44,61.73,107.83,67Z"/></svg>
                        TikTok</a>
                    </li>
                    <li><a href="skincare-products.html" class="hover:text-taupe transition-colors flex items-center gap-2">
                        <i data-lucide="shopping-bag" class="w-4 h-4 text-taupe"></i> Skincare</a>
                    </li>
                    <li><a href="memberships.html" class="hover:text-taupe transition-colors flex items-center gap-2">
                        <i data-lucide="sparkles" class="w-4 h-4 text-taupe"></i> Glass Skin Membership</a>
                    </li>
                    <li><a href="https://suaglow.myaestheticrecord.com/online-booking/" target="_blank" class="hover:text-taupe transition-colors flex items-center gap-2">
                        <i data-lucide="calendar" class="w-4 h-4 text-taupe"></i> Online Booking</a>
                    </li>
                </ul>
            </div>
            <div>
                <h4 class="heading-wide text-xs tracking-[0.3em] mb-6 opacity-40">Policies</h4>
                <ul class="space-y-4 text-sm font-body text-white/70">
                    <li><a href="privacy-policy.html" class="hover:text-taupe transition-colors">Privacy Policy</a></li>
                    <li><a href="terms-and-conditions.html" class="hover:text-taupe transition-colors">Terms &amp; Conditions</a></li>
                    <li><a href="hippa-policy.html" class="hover:text-taupe transition-colors">HIPPA Policy</a></li>
                    <li><a href="accessibility-statement.html" class="hover:text-taupe transition-colors">Accessibility Statement</a></li>
                    <li><a href="cookie-notices-choices.html" class="hover:text-taupe transition-colors">Cookie Notices & Choices</a></li>
                </ul>
            </div>
        </div>
        
        <!-- Medical Disclaimer & Oversight Statement -->
        <div class="pt-8 border-t border-white/[0.03] text-xs font-body text-white/45 leading-relaxed space-y-3 max-w-5xl mx-auto text-center mb-8">
            <p>At SUA GLOW, all medical aesthetic treatments are performed by Sophia Yang, PA-C, under the supervision and medical delegation of Dr. Adam Yang, MD.</p>
            <p>Our approach incorporates globally recognized aesthetic techniques, including those used in Korean dermatology, and is delivered in accordance with applicable regulations. Treatment plans and product details are personalized and reviewed during your consultation.</p>
        </div>
        
        <div class="pt-8 border-t border-white/[0.03] flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.3em] font-bold opacity-30">
            <div class="flex items-center gap-4">
                <p>© 2026 SUA GLOW  |  Developed By <a href="mailto:kameron@m360health.com" class="hover:underline transition-all">Kameron Allen</a></p>
            </div>
            <div class="flex flex-wrap justify-center gap-4 md:gap-8">
                <a href="privacy-policy.html" class="hover:opacity-100 transition-opacity">Privacy Policy</a>
                <a href="terms-and-conditions.html" class="hover:opacity-100 transition-opacity">Terms</a>
                <a href="hippa-policy.html" class="hover:opacity-100 transition-opacity">HIPPA</a>
                <a href="accessibility-statement.html" class="hover:opacity-100 transition-opacity">Accessibility</a>
                <a href="cookie-notices-choices.html" class="hover:opacity-100 transition-opacity">Cookies</a>
            </div>
        </div>
    </div>
</footer>
`;

// Universal Near Me Section Component Fallback
if (typeof NEARME_HTML === 'undefined') {
    window.NEARME_HTML = `
<!-- Location Context — "Near Me" Section -->
<section id="location" data-nav-theme="dark" class="py-20 md:py-24 px-6 md:px-12 lg:px-16 bg-white border-t border-charcoal/5 relative z-10">
    <div class="max-w-7xl mx-auto">
        <div class="flex flex-col md:flex-row gap-12 md:gap-20 items-start">
            <div class="md:w-1/3 animate-on-scroll fade-right">
                <h2 class="heading-wide text-2xl sm:text-3xl mb-4 text-near-black leading-tight"><span id="nearme-product">SUA GLOW</span> Near Me</h2>
                <p class="text-xs uppercase tracking-[0.4em] text-[#AA987C] font-bold">Serving DFW Masterfully</p>
            </div>
            <div class="md:w-2/3 animate-on-scroll fade-left delay-100">
                <p class="text-base sm:text-lg font-light leading-relaxed text-charcoal/80 mb-8 sm:mb-10">
                    SUA GLOW is located in <strong class="font-semibold text-near-black">Carrollton, TX</strong>, quietly
                    serving skin obsessives from the entire DFW metroplex including:
                </p>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-y-4 sm:gap-y-5 text-xs uppercase tracking-[0.25em] font-bold text-charcoal/50">
                    <span>• Carrollton</span> <span>• Dallas</span> <span>• Frisco</span> <span>• Plano</span>
                    <span>• McKinney</span> <span>• Irving</span> <span>• Coppell</span> <span>• Lewisville</span>
                    <span>• Southlake</span> <span>• Grapevine</span> <span>• Ft Worth</span> <span>• Richardson</span>
                </div>
            </div>
        </div>
    </div>
</section>
`;
}

