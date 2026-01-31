"use client";

import Card from './ui/Card';
import SectionHeading from './ui/SectionHeading';

export default function ComplianceSection() {
    const complianceAreas = [
        {
            category: 'Real Estate Compliance',
            items: ['RERA Registration', 'Property Due Diligence', 'Title Verification', 'Lease Agreements']
        },
        {
            category: 'Labour & HR Compliance',
            items: ['PF & ESI Registration', 'Contract Labour Act', 'Payroll Management', 'Employee Policies']
        },
        {
            category: 'Vendor & Contract Management',
            items: ['Vendor Agreements', 'Service Contracts', 'Compliance Audits', 'Risk Assessment']
        }
    ];

    return (
        <section id="compliance" className="py-16 lg:py-24 bg-cream-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ paddingLeft: '1rem', paddingRight: '1rem' }}>
                <SectionHeading
                    title="Compliance Solutions"
                    subtitle="End-to-end statutory compliance for seamless business operations"
                />

                <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-12">
                    {complianceAreas.map((area, index) => (
                        <Card key={index} className="bg-white hover:shadow-xl transition-shadow duration-300">
                            <h3 className="text-xl font-heading font-semibold text-charcoal-900 mb-4 border-b border-cream-200 pb-3">
                                {area.category}
                            </h3>
                            <ul className="space-y-2">
                                {area.items.map((item, idx) => (
                                    <li key={idx} className="flex items-start text-charcoal-700">
                                        <span className="text-gold-500 mr-2">✓</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    ))}
                </div>

                {/* CTA */}
                <div className="mt-12 text-center">
                    <a
                        href="#contact"
                        className="inline-block bg-charcoal-900 hover:bg-charcoal-800 text-white font-semibold px-8 py-3 rounded-md transition-colors duration-300"
                    >
                        Get Compliance Audit
                    </a>
                </div>
            </div>
        </section>
    );
}
