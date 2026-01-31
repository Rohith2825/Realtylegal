"use client";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-charcoal-900 text-cream-100 py-12 lg:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ paddingLeft: '1rem', paddingRight: '1rem' }}>
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-2xl font-heading font-bold text-gold-400 mb-4">
                            Realty Legal
                        </h3>
                        <p className="text-cream-200 text-sm leading-relaxed">
                            Expert real estate and labour law services in Bangalore. Your trusted legal partner for compliance and growth.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#services" className="text-cream-200 hover:text-gold-400 transition-colors">Services</a></li>
                            <li><a href="#compliance" className="text-cream-200 hover:text-gold-400 transition-colors">Compliance</a></li>
                            <li><a href="#clients" className="text-cream-200 hover:text-gold-400 transition-colors">Clients</a></li>
                            <li><a href="#contact" className="text-cream-200 hover:text-gold-400 transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Our Services</h4>
                        <ul className="space-y-2 text-sm">
                            <li className="text-cream-200">Real Estate Law</li>
                            <li className="text-cream-200">Labour Compliance</li>
                            <li className="text-cream-200">Vendor Management</li>
                            <li className="text-cream-200">NRI Legal Services</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-charcoal-700 pt-8 mt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-cream-300">
                        <p>© {currentYear} Realty Legal. All rights reserved.</p>
                        <div className="flex gap-6">
                            <a href="/privacy-policy" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
                            <a href="/terms" className="hover:text-gold-400 transition-colors">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
