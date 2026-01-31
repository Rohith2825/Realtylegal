"use client";

import SectionHeading from './ui/SectionHeading';

export default function ClienteleSection() {
    const industries = [
        'Real Estate Developers',
        'IT & Technology Firms',
        'Manufacturing Units',
        'Retail & E-commerce',
        'Healthcare Providers',
        'Hospitality Industry'
    ];

    return (
        <section id="clients" className="py-16 lg:py-24 bg-cream-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ paddingLeft: '1rem', paddingRight: '1rem' }}>
                <SectionHeading
                    title="Trusted by Leading Businesses"
                    subtitle="Serving 500+ clients across diverse industries"
                />

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-12">
                    {industries.map((industry, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition-shadow duration-300"
                        >
                            <p className="text-charcoal-800 font-medium text-sm">
                                {industry}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
