"use client";

import React, { useState } from 'react';
import SectionHeading from './ui/SectionHeading';
import Button from './ui/Button';

export default function ContactSection() {
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        service: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission (implement your logic here)
        console.log('Form submitted:', formData);
        alert('Thank you for your inquiry. We will contact you shortly.');
    };

    return (
        <section id="contact" className="py-16 lg:py-24 bg-cream-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{paddingLeft: "1rem", paddingRight: "1rem"}}>
                <SectionHeading
                    title="Get in Touch"
                    subtitle="We're here to answer your questions and provide expert legal guidance"
                />

                <div className="max-w-3xl mx-auto">
                    <div className="bg-cream-100 p-8 md:p-12 rounded-sm border border-cream-200">
                        <div className="text-center mb-8">
                            <p className="text-lg text-charcoal-700 mb-2">
                                <strong>Confidential. Professional. Hassle-free.</strong>
                            </p>
                            <p className="text-charcoal-700">
                                All consultations are treated with strict confidentiality
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-charcoal-800 font-medium mb-2">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-cream-50 border border-cream-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gold-500 text-charcoal-900"
                                    placeholder="Your name"
                                />
                            </div>

                            <div>
                                <label htmlFor="company" className="block text-charcoal-800 font-medium mb-2">
                                    Company Name
                                </label>
                                <input
                                    type="text"
                                    id="company"
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-cream-50 border border-cream-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gold-500 text-charcoal-900"
                                    placeholder="Your company (optional)"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-charcoal-800 font-medium mb-2">
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-cream-50 border border-cream-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gold-500 text-charcoal-900"
                                    placeholder="your@email.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="service" className="block text-charcoal-800 font-medium mb-2">
                                    Service Required *
                                </label>
                                <select
                                    id="service"
                                    name="service"
                                    required
                                    value={formData.service}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-cream-50 border border-cream-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gold-500 text-charcoal-900"
                                >
                                    <option value="">Select a service</option>
                                    <option value="real-estate">Real Estate Law</option>
                                    <option value="labour-law">Labour Law Compliance</option>
                                    <option value="statutory">Statutory Compliance</option>
                                    <option value="payroll">Payroll Management</option>
                                    <option value="corporate">Corporate Legal Services</option>
                                    <option value="vendor">Vendor Compliance</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-charcoal-800 font-medium mb-2">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-cream-50 border border-cream-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gold-500 text-charcoal-900 resize-none"
                                    placeholder="Tell us briefly about your requirements (optional)"
                                />
                            </div>

                            <div className="text-center">
                                <Button type="submit" variant="primary" className="w-full md:w-auto px-12 py-4 text-lg">
                                    Submit Inquiry
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
