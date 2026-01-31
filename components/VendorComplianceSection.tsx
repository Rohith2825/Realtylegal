import React from 'react';
import SectionHeading from './ui/SectionHeading';

export default function VendorComplianceSection() {
    const services = [
        {
            title: "Vendor Audits",
            description: "Comprehensive audits of vendor compliance with labour laws and statutory requirements."
        },
        {
            title: "Risk Assessments",
            description: "Thorough evaluation of compliance risks associated with vendors and contractors."
        },
        {
            title: "Real-time Reporting",
            description: "Live compliance tracking and reporting systems for complete visibility."
        },
        {
            title: "Government Liaisoning",
            description: "Expert representation and liaison with government authorities and regulatory bodies."
        },
        {
            title: "Inspection Support",
            description: "Professional representation during regulatory inspections and audits."
        }
    ];

    return (
        <section className="py-16 lg:py-24 bg-cream-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{paddingLeft: "1rem", paddingRight: "1rem"}}>
                <SectionHeading
                    title="Vendor & Contractor Compliance"
                    subtitle="Ensuring third-party compliance for seamless operations"
                />

                <div className="max-w-3xl mx-auto mb-12 text-center">
                    <p className="text-lg text-charcoal-700 leading-relaxed">
                        Managing vendor and contractor compliance is critical for organizations.
                        Our structured approach ensures all third-party relationships meet regulatory
                        standards, reducing your liability and operational risks.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="p-8 bg-cream-50 border border-cream-200 rounded-sm hover:shadow-md transition-shadow"
                        >
                            <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-heading font-semibold text-charcoal-900 mb-3">
                                {service.title}
                            </h3>
                            <p className="text-charcoal-700 leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
