import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ChevronUp } from 'lucide-react';

const quickLinks = [
    { label: 'Home', path: "/home" },
    { label: 'Services', path: "/services" },
    { label: 'Our Work', path: "/gallery" },
    { label: 'About Us', path: "/about" }
];
const serviceLinks = [
    { label: "Hair Styling", slug: "hair" },
    { label: "Makeup", slug: "makeup" },
    { label: "Skincare", slug: "skincare" },
    { label: "Nails", slug: "nails" },
    { label: "Spa & Massage", slug: "spa-massage" },
    { label: "Hair Removal", slug: "hair-removal" },
];
function InstagramIcon() {
    return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
    );
};
function FacebookIcon() {
    return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
    );
};
const socialLinks = [
    { label: 'Instagram', Icon: InstagramIcon, url: 'https://www.instagram.com/' },
    { label: 'Facebook', Icon: FacebookIcon, url: 'https://www.facebook.com/' }
];
const linkClass =
    "inline-block text-sm text-rose-200 hover:text-white hover:translate-x-1 transition-all duration-200";
export default function Footer() {
    return (
        <footer id="footer" className="scroll-mt-20 bg-[#4A1525] text-rose-200">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                    <img src="/logo.png" alt="Logo" className="w-16 h-auto mb-4" />
                    <p className="font-body text-[11px] uppercase tracking-[0.3em] text-rose-300 mt-1">
                        Beauty Salon
                    </p>
                    <p className="font-body text-sm leading-relaxed text-rose-200/90 mt-5 max-w-xs">
                        Premium hair, makeup and skincare services tailored to bring out your natural radiance.
                    </p>
                    <div className=" flex gap-4 mt-6">
                        {socialLinks.map(({ label, Icon, url }) => (
                            <a
                                key={label}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-rose-200 hover:text-white">
                                <Icon />
                            </a>
                        ))
                        }
                    </div>
                </div>
                <nav aria-label="Quick Links" className="mt-4">
                    <h3 className="font-display text-lg font-bold text-white mb-5">Quick Links</h3>
                    <ul className="space-y-3 font-body">
                        {quickLinks.map((link) => (
                            <li key={link.slug}>
                                <a href={link.url} className={linkClass}>
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <nav aria-label="Services" className="mt-4">
                    <h3 className="font-display text-lg font-bold text-white mb-5">Services</h3>
                    <ul className="space-y-3 font-body">
                        {serviceLinks.map((link) => (
                            <li key={link.slug}>
                                <Link
                                    to={'/services/${link.slug}'}
                                    className={linkClass}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div>
                    <h3 className="font-display text-lg font-bold text-white mb-5">Contact Us</h3>
                    <ul className="space-y-4 font-body text-sm">
                        <li className="flex gap-3 items-start">
                            <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-rose-300" aria-hidden="true" />
                            <span>123 Blossom Street, Your City</span>
                        </li>
                        <li className="flex gap-3 items-start">
                            <Phone className="w-4 h-4 mt-0.5 shrink-0 text-rose-300" aria-hidden="true" />
                            <a href="tel:+15551234567" className="hover:text-white transition-colors">
                                +1 (555) 123-4567
                            </a>
                        </li>
                        <li className="flex gap-3 items-start">
                            <Mail className="w-4 h-4 mt-0.5 shrink-0 text-rose-300" aria-hidden="true" />
                            <a href="mailto:hello@glowsalon.com" className="hover:text-white transition-colors break-all">
                                hello@glowsalon.com
                            </a>
                        </li>
                        <li className="flex gap-3 items-start">
                            <Clock className="w-4 h-4 mt-0.5 shrink-0 text-rose-300" aria-hidden="true" />
                            <span>
                                Mon – Sat: 9:00 AM – 8:00 PM
                                <br />
                                Sun: Closed
                            </span>
                        </li>
                    </ul>
                </div>
                <div className="border-t border-white/10">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between font-body text-xs text-rose-300">
                        <p className='me-6'>© {new Date().getFullYear()} Glow Beauty Salon. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
