import React from 'react';
import SectionHeading from './ui/SectionHeading';

export default function AboutSection() {
    return (
        <section id="about" className="py-16 lg:py-24 bg-cream-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{paddingLeft: "1rem", paddingRight: "1rem"}}>
                <div className="max-w-4xl mx-auto text-center">
                    <SectionHeading
                        title="About Realty Legal"
                        subtitle="Your trusted partner in legal compliance and corporate advisory"
                    />

                    <div className="space-y-6 text-base sm:text-lg text-charcoal-700 leading-relaxed">
                        <p>
                            Realty Legal stands as a pillar of excellence in legal and compliance services,
                            bringing together dedicated legal experts with deep knowledge in Real Estate Law,
                            Labour Law Compliance, and Corporate Legal matters.
                        </p>

                        <p>
                            With years of experience serving corporates, startups, and enterprises, we pride
                            ourselves on our calm authority and meticulous approach to compliance accuracy.
                            Our mission is simple: minimize legal risks and costs while providing accessible,
                            professional legal support.
                        </p>

                        <div className="grid md:grid-cols-3 gap-8 mt-12">
                            <div className="p-6">
                                <div className="text-4xl font-heading font-bold text-gold-500 mb-2">10+</div>
                                <div className="text-charcoal-800 font-medium">Years of Experience</div>
                            </div>
                            <div className="p-6">
                                <div className="text-4xl font-heading font-bold text-gold-500 mb-2">500+</div>
                                <div className="text-charcoal-800 font-medium">Clients Served</div>
                            </div>
                            <div className="p-6">
                                <div className="text-4xl font-heading font-bold text-gold-500 mb-2">100%</div>
                                <div className="text-charcoal-800 font-medium">Compliance Accuracy</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
