import React from 'react';
import SectionHeading from './ui/SectionHeading';

export default function ComplianceSection() {
    const complianceCategories = [
        {
            title: "Occupational Safety & Health",
            items: [
                "Factories Act compliance",
                "Workplace safety regulations",
                "Health standards monitoring"
            ]
        },
        {
            title: "Wages & Payment Acts",
            items: [
                "Minimum Wages Act",
                "Payment of Wages Act",
                "Equal Remuneration Act"
            ]
        },
        {
            title: "Industrial Relations",
            items: [
                "Industrial Disputes Act",
                "Trade Unions Act",
                "Employee relations management"
            ]
        },
        {
            title: "Social Security",
            items: [
                "Employees' Provident Fund",
                "Employees' State Insurance",
                "Gratuity and bonus compliance"
            ]
        },
        {
            title: "POSH Compliance",
            items: [
                "Prevention of Sexual Harassment",
                "Internal committee formation",
                "Policy implementation and training"
            ]
        },
        {
            title: "Vendor & Contractor",
            items: [
                "Contract Labour Act compliance",
                "Vendor audits and assessments",
                "Third-party compliance management"
            ]
        }
    ];

    return (
        <section id="compliance" className="py-16 lg:py-24 bg-cream-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{paddingLeft: "1rem", paddingRight: "1rem"}}>
                <SectionHeading
                    title="Statutory Compliance Expertise"
                    subtitle="Protecting your organization from legal and financial risks"
                />

                <div className="max-w-3xl mx-auto mb-12 lg:mb-16 space-y-6 text-base sm:text-lg text-charcoal-700">
                    <div className="bg-cream-100 p-6 sm:p-8 rounded-sm">
                        <h3 className="text-xl sm:text-2xl font-heading font-semibold text-charcoal-900 mb-4">
                            What is Statutory Compliance?
                        </h3>
                        <p className="leading-relaxed">
                            Statutory compliance refers to the legal framework within which organizations must operate,
                            encompassing all laws, regulations, and standards applicable to their industry and operations.
                            It ensures adherence to government mandates and industry-specific requirements.
                        </p>
                    </div>

                    <div className="bg-cream-100 p-6 sm:p-8 rounded-sm">
                        <h3 className="text-xl sm:text-2xl font-heading font-semibold text-charcoal-900 mb-4">
                            Why It's Critical
                        </h3>
                        <p className="leading-relaxed">
                            Non-compliance can result in severe penalties, legal actions, reputational damage, and
                            operational disruptions. Proactive compliance management protects your organization from
                            financial losses and ensures smooth business operations.
                        </p>
                    </div>

                    <div className="bg-cream-100 p-6 sm:p-8 rounded-sm">
                        <h3 className="text-xl sm:text-2xl font-heading font-semibold text-charcoal-900 mb-4">
                            How Realty Legal Helps
                        </h3>
                        <p className="leading-relaxed">
                            Our comprehensive compliance framework identifies applicable laws, implements robust processes,
                            conducts regular audits, and maintains documentation. We reduce your legal and financial risks
                            while ensuring complete peace of mind.
                        </p>
                    </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                    {complianceCategories.map((category, index) => (
                        <div key={index} className="p-6 bg-cream-100 border border-cream-200 rounded-sm">
                            <h4 className="text-xl font-heading font-semibold text-charcoal-900 mb-4">
                                {category.title}
                            </h4>
                            <ul className="space-y-2">
                                {category.items.map((item, idx) => (
                                    <li key={idx} className="flex items-start text-charcoal-700">
                                        <span className="text-gold-500 mr-2">•</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
