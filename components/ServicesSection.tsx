import React from 'react';
import SectionHeading from './ui/SectionHeading';
import Card from './ui/Card';

export default function ServicesSection() {
    return (
        <section id="services" className="py-16 lg:py-24 bg-cream-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{paddingLeft: "1rem", paddingRight: "1rem"}}>
                <SectionHeading
                    title="Our Services"
                    subtitle="Comprehensive legal and compliance solutions tailored to your business needs"
                />

                {/* Legal & Corporate Services */}
                <div className="mb-16">
                    <h3 className="text-2xl sm:text-3xl font-heading font-semibold text-charcoal-900 mb-8 text-center">
                        Legal & Corporate Services
                    </h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                        <Card title="Contracts">
                            <p>Drafting, vetting, and negotiation of all types of legal agreements and contracts.</p>
                        </Card>
                        <Card title="M&A Advisory">
                            <p>Expert guidance on mergers, acquisitions, and corporate restructuring.</p>
                        </Card>
                        <Card title="Corporate Governance">
                            <p>Ensuring compliance with corporate laws and best governance practices.</p>
                        </Card>
                        <Card title="Litigation Support">
                            <p>Legal opinions and comprehensive litigation support services.</p>
                        </Card>
                    </div>
                </div>

                {/* Labour Law & Compliance Services */}
                <div>
                    <h3 className="text-2xl sm:text-3xl font-heading font-semibold text-charcoal-900 mb-8 text-center">
                        Labour Law & Compliance Services
                    </h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                        <Card title="Labour Law Consultancy">
                            <p>Expert advice on all aspects of Indian labour laws and regulations.</p>
                        </Card>
                        <Card title="Statutory Compliance">
                            <p>End-to-end management of statutory compliance requirements.</p>
                        </Card>
                        <Card title="Payroll Management">
                            <p>Comprehensive payroll processing and compliance management.</p>
                        </Card>
                        <Card title="HR Statutory Audits">
                            <p>Thorough audits to ensure compliance with all HR-related statutes.</p>
                        </Card>
                        <Card title="Domestic Enquiry">
                            <p>Conducting fair and legally compliant domestic enquiries.</p>
                        </Card>
                        <Card title="Manpower Staffing">
                            <p>Compliant manpower solutions for your organization.</p>
                        </Card>
                        <Card title="HR Training">
                            <p>Training programs on labour laws and HR compliance.</p>
                        </Card>
                        <Card title="Court Representation">
                            <p>Expert representation in labour and employment matters.</p>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
}
