import React from 'react';
import SectionHeading from './ui/SectionHeading';

export default function ClienteleSection() {
    const clients = [
        "Paybooks Technologies",
        "Enerpac India",
        "Ezetap Mobile Solutions",
        "Schunk Metal & Carbon",
        "Zacco India (R&D & Cyber Security)",
        "Leading Real Estate Developers",
        "Major IT & Technology Companies",
        "Manufacturing Enterprises",
        "Healthcare Organizations",
        "Consulting Firms",
        "Startup Ecosystem Partners",
        "E-commerce Platforms"
    ];

    const industries = [
        "Real Estate & Construction",
        "Information Technology",
        "Manufacturing & Engineering",
        "Healthcare & Pharmaceuticals",
        "Financial Services",
        "E-commerce & Retail",
        "Consulting & Professional Services",
        "Startups & Emerging Businesses"
    ];

    return (
        <section id="industries" className="py-16 lg:py-24 bg-cream-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{paddingLeft: "1rem", paddingRight: "1rem"}}>
                <SectionHeading
                    title="Industries & Clientele"
                    subtitle="Trusted by leading organizations across diverse sectors"
                />

                <div className="mb-16">
                    <h3 className="text-2xl font-heading font-semibold text-charcoal-900 text-center mb-8">
                        Industries We Serve
                    </h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
                        {industries.map((industry, index) => (
                            <div
                                key={index}
                                className="p-4 bg-cream-100 border border-cream-200 rounded-sm text-center text-charcoal-800 font-medium"
                            >
                                {industry}
                            </div>
                        ))}
                    </div>
                </div>

                <div id="clients">
                    <h3 className="text-2xl font-heading font-semibold text-charcoal-900 text-center mb-8">
                        Select Clients
                    </h3>
                    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
                        {clients.map((client, index) => (
                            <div
                                key={index}
                                className="p-6 bg-cream-100 border border-cream-200 rounded-sm text-center text-charcoal-700"
                            >
                                {client}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <p className="text-charcoal-700 italic">
                        And many more organizations across India and globally
                    </p>
                </div>
            </div>
        </section>
    );
}
