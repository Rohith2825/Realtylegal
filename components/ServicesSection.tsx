"use client";

import Card from './ui/Card';
import SectionHeading from './ui/SectionHeading';

export default function ServicesSection() {
    const services = [
        {
            title: 'Real Estate Law',
            description: 'Property transactions, title verification, RERA compliance & dispute resolution for buyers, sellers and developers.',
            icon: '🏢',
        },
        {
            title: 'Labour & HR Compliance',
            description: 'Employment law, statutory compliance, payroll management & employee relations for seamless workforce management.',
            icon: '⚖️',
        },
        {
            title: 'Vendor & Contract Management',
            description: 'Contract drafting, vendor compliance, risk assessment & service agreement management for corporates.',
            icon: '📋',
        },
        {
            title: 'NRI Legal Services',
            description: 'Property management, POA services, remote legal assistance & investment advisory for Non-Resident Indians.',
            icon: '🌍',
        },
    ];

    return (
        <section id="services" className="py-16 lg:py-24 bg-cream-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ paddingLeft: '1rem', paddingRight: '1rem' }}>
                <SectionHeading
                    title="Our Services"
                    subtitle="Comprehensive legal solutions tailored to your business needs"
                />

                <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mt-12">
                    {services.map((service, index) => (
                        <Card key={index} className="hover:shadow-xl transition-shadow duration-300">
                            <div className="flex items-start gap-4">
                                <div className="text-4xl">{service.icon}</div>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-heading font-semibold text-charcoal-900 mb-3">
                                        {service.title}
                                    </h3>
                                    <p className="text-charcoal-700 leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
