import React from 'react';
import Link from 'next/link';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const services = [
        { name: "Contracts & Drafting", href: "#services" },
        { name: "M&A Advisory", href: "#services" },
        { name: "Labour Law Compliance", href: "#services" },
        { name: "Payroll Management", href: "#services" },
        { name: "Statutory Compliance", href: "#compliance" },
        { name: "Vendor Compliance", href: "#compliance" }
    ];

    const complianceAreas = [
        "Occupational Safety & Health",
        "Wages & Payment Acts",
        "Social Security Laws",
        "POSH Compliance",
        "Industrial Relations",
        "Contract Labour Act"
    ];

    return (
        <footer className="bg-charcoal-900 text-cream-100 py-12 lg:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{paddingLeft: "1rem", paddingRight: "1rem"}}>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-2xl font-heading font-bold text-cream-50 mb-4">
                            Realty Legal
                        </h3>
                        <p className="text-cream-200 mb-4 leading-relaxed">
                            Trusted legal and compliance partners for corporates, startups, and NRIs.
                        </p>
                        <p className="text-cream-200 text-sm">
                            Professional. Reliable. Accessible.
                        </p>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-heading font-semibold text-cream-50 mb-4">
                            Our Services
                        </h4>
                        <ul className="space-y-2">
                            {services.map((service, index) => (
                                <li key={index}>
                                    <Link
                                        href={service.href}
                                        className="text-cream-200 hover:text-gold-400 transition-colors text-sm"
                                    >
                                        {service.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Compliance Areas */}
                    <div>
                        <h4 className="text-lg font-heading font-semibold text-cream-50 mb-4">
                            Compliance Expertise
                        </h4>
                        <ul className="space-y-2">
                            {complianceAreas.map((area, index) => (
                                <li key={index} className="text-cream-200 text-sm">
                                    {area}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-heading font-semibold text-cream-50 mb-4">
                            Contact Us
                        </h4>
                        <div className="space-y-3 text-cream-200 text-sm">
                            <p>
                                <strong className="text-cream-50">Email:</strong><br />
                                contact@realtylegal.in
                            </p>
                            <p>
                                <strong className="text-cream-50">Phone:</strong><br />
                                +91 XXX XXX XXXX
                            </p>
                            <p>
                                <strong className="text-cream-50">Location:</strong><br />
                                Bangalore, India
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-charcoal-700 text-center">
                    <p className="text-cream-200 text-sm">
                        © {currentYear} Realty Legal. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
