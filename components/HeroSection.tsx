import React from 'react';
import Button from './ui/Button';

export default function HeroSection() {
    return (
        <section id="home" className="relative min-h-screen flex items-center pt-20 bg-gradient-to-b from-cream-50 to-cream-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20" style={{ paddingLeft: '1rem', paddingRight: '1rem' }}>
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    {/* Left Content */}
                    <div className="max-w-2xl">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-charcoal-900 leading-tight mb-6">
                            Trusted Legal & Compliance Partners for Real Estate & Labour Law
                        </h1>

                        <p className="text-base sm:text-lg md:text-xl text-charcoal-700 mb-8 leading-relaxed">
                            End-to-end compliance solutions designed for corporates, startups, and NRIs.
                            Experience seamless legal expertise with online consultations and doorstep services.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button variant="primary" className="text-base sm:text-lg px-8 sm:px-10 py-3 sm:py-4">
                                Book an Online Consultation
                            </Button>
                            <Button variant="secondary" className="text-base sm:text-lg px-8 sm:px-10 py-3 sm:py-4">
                                Explore Our Services
                            </Button>
                        </div>
                    </div>

                    {/* Right Visual */}
                    <div className="relative h-96 lg:h-[600px] rounded-sm overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-gold-400/20 to-beige-400/30" />
                        {/* Abstract pattern overlay */}
                        <div className="absolute inset-0 opacity-10">
                            <svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                                <defs>
                                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                                    </pattern>
                                </defs>
                                <rect width="800" height="800" fill="url(#grid)" className="text-charcoal-900" />
                            </svg>
                        </div>
                        {/* Abstract shapes */}
                        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-gold-500 rotate-45" />
                        <div className="absolute bottom-20 right-20 w-24 h-24 border-2 border-charcoal-800" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-gold-400 rounded-full opacity-30" />
                    </div>
                </div>
            </div>
        </section>
    );
}
