"use client";

export default function HeroSection() {
    return (
        <section id="home" className="relative min-h-screen flex items-center pt-20 bg-gradient-to-b from-cream-50 to-cream-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20" style={{ paddingLeft: '1rem', paddingRight: '1rem' }}>
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    {/* Left Content */}
                    <div className="max-w-2xl">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-charcoal-900 mb-4 sm:mb-6 leading-tight">
                            Bangalore's Trusted Real Estate & Labour Law Experts
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl text-charcoal-700 mb-6 sm:mb-8 leading-relaxed">
                            Professional legal compliance for corporates, startups & NRIs. Expert guidance in property law, HR compliance & vendor management.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                            <a
                                href="#contact"
                                className="inline-block text-center bg-gold-500 hover:bg-gold-400 text-white font-semibold text-base sm:text-lg px-8 sm:px-10 py-3 sm:py-4 rounded-md transition-all duration-300 shadow-md hover:shadow-lg"
                            >
                                Schedule Consultation
                            </a>
                            <a
                                href="#services"
                                className="inline-block text-center border-2 border-charcoal-800 text-charcoal-800 hover:bg-charcoal-800 hover:text-cream-50 font-semibold text-base sm:text-lg px-8 sm:px-10 py-3 sm:py-4 rounded-md transition-all duration-300"
                            >
                                Our Services
                            </a>
                        </div>
                    </div>

                    {/* Right Visual Element */}
                    <div className="relative hidden lg:flex items-center justify-center">
                        <div className="relative w-full h-96">
                            {/* Decorative geometric shapes */}
                            <div className="absolute top-1/4 left-1/4 w-48 h-48 border-2 border-gold-400 rotate-45 opacity-20"></div>
                            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full border-2 border-beige-400 opacity-30"></div>
                            <div className="absolute top-1/2 right-1/3 w-32 h-32 border-2 border-charcoal-700 opacity-15"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
