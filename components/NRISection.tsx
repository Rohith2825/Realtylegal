import React from 'react';
import SectionHeading from './ui/SectionHeading';
import Button from './ui/Button';

export default function NRISection() {
    const features = [
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
            ),
            title: "Online Video Consultations",
            description: "Connect with our legal experts from anywhere in the world via secure video conferencing."
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
            ),
            title: "Doorstep Services",
            description: "We come to you for document signing, physical meetings, and on-site consultations."
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            ),
            title: "Remote Document Handling",
            description: "Secure digital document exchange, e-signatures, and paperless processing."
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            ),
            title: "Easy Scheduling",
            description: "Book appointments at your convenience across different time zones."
        }
    ];

    return (
        <section className="py-16 lg:py-24 bg-gradient-to-b from-cream-100 to-cream-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{paddingLeft: "1rem", paddingRight: "1rem"}}>
                <SectionHeading
                    title="NRI-Friendly Legal Services"
                    subtitle="Comprehensive legal support for Non-Resident Indians, no matter where you are"
                />

                <div className="max-w-3xl mx-auto mb-12 text-center">
                    <p className="text-lg text-charcoal-700 leading-relaxed">
                        Distance shouldn't be a barrier to quality legal services. We offer seamless online
                        consultations, doorstep services, and remote document handling specifically designed
                        for NRIs managing legal matters in India.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {features.map((feature, index) => (
                        <div key={index} className="text-center">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-gold-500/10 rounded-full mb-4 text-gold-500">
                                {feature.icon}
                            </div>
                            <h3 className="text-lg font-heading font-semibold text-charcoal-900 mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-charcoal-700 text-sm">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <Button variant="primary" className="text-lg px-10 py-4">
                        Schedule a Call from Anywhere
                    </Button>
                </div>
            </div>
        </section>
    );
}
