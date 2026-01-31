"use client";

import { useEffect } from 'react';
import { getCalApi } from "@calcom/embed-react";
import SectionHeading from './ui/SectionHeading';

export default function ContactSection() {
    useEffect(() => {
        (async function () {
            const cal = await getCalApi();
            cal("ui", {
                "theme": "light",
                "styles": { "branding": { "brandColor": "#b8954d" } },
                "hideEventTypeDetails": false,
                "layout": "month_view"
            });
        })();
    }, []);

    return (
        <section id="contact" className="py-16 lg:py-24 bg-gradient-to-b from-cream-100 to-cream-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ paddingLeft: '1rem', paddingRight: '1rem' }}>
                <SectionHeading
                    title="Schedule Your Consultation"
                    subtitle="Book a meeting with our legal experts at your convenience"
                />

                <div className="grid lg:grid-cols-2 gap-12 mt-12 max-w-6xl mx-auto">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-2xl font-heading font-semibold text-charcoal-900 mb-4">
                                Why Schedule a Consultation?
                            </h3>
                            <ul className="space-y-3 text-charcoal-700">
                                <li className="flex items-start">
                                    <span className="text-gold-500 mr-2 text-xl">✓</span>
                                    <span>Get expert legal advice tailored to your needs</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-gold-500 mr-2 text-xl">✓</span>
                                    <span>Discuss your real estate or labour law concerns</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-gold-500 mr-2 text-xl">✓</span>
                                    <span>Receive personalized compliance solutions</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-gold-500 mr-2 text-xl">✓</span>
                                    <span>Free initial consultation available</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-white rounded-lg shadow-md p-6">
                            <h3 className="text-xl font-heading font-semibold text-charcoal-900 mb-4">Our Office</h3>
                            <div className="space-y-3 text-charcoal-700">
                                <div className="flex items-start">
                                    <span className="text-gold-500 mr-3">📍</span>
                                    <div>
                                        <p className="font-medium">Bangalore Office</p>
                                        <p className="text-sm">[Your Office Address]<br />Bangalore - 560001<br />Karnataka, India</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <span className="text-gold-500 mr-3">📞</span>
                                    <div>
                                        <p className="font-medium">Phone</p>
                                        <p className="text-sm">+91 XXX XXX XXXX</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <span className="text-gold-500 mr-3">📧</span>
                                    <div>
                                        <p className="font-medium">Email</p>
                                        <p className="text-sm">contact@realtylegal.in</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <span className="text-gold-500 mr-3">🕐</span>
                                    <div>
                                        <p className="font-medium">Business Hours</p>
                                        <p className="text-sm">Mon-Sat: 9:00 AM - 6:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Cal.com Scheduling Interface */}
                    <div className="bg-white rounded-lg shadow-lg p-6 lg:p-8">
                        <h3 className="text-xl font-heading font-semibold text-charcoal-900 mb-4">
                            Book Your Appointment
                        </h3>
                        <p className="text-charcoal-600 mb-6 text-sm">
                            Choose a convenient time slot below. You'll receive a confirmation email with meeting details.
                        </p>

                        {/* Cal.com Embed */}
                        <div className="cal-embed-container">
                            <button
                                data-cal-link="realty-legal/consultation"
                                data-cal-config='{"layout":"month_view","theme":"light"}'
                                className="w-full bg-gold-500 hover:bg-gold-400 text-white font-semibold px-8 py-4 rounded-md transition-colors duration-300 text-lg"
                            >
                                Schedule Consultation
                            </button>
                        </div>
                    </div>
                </div>

                {/* Additional CTA */}
                <div className="mt-12 text-center">
                    <p className="text-charcoal-600 mb-4">
                        Prefer to reach out directly?
                    </p>
                    <a
                        href="mailto:contact@realtylegal.in"
                        className="inline-block text-gold-500 hover:text-gold-400 font-semibold underline"
                    >
                        Send us an email
                    </a>
                </div>
            </div>
        </section>
    );
}
