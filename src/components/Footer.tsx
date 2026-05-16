import { Mail, Phone, MapPin, Globe, Camera, MessageCircle, Play, Share2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-bg-dark text-gray-400">
      {/* Newsletter Section */}
      <div className="border-b border-white/5">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="text-center md:text-left">
              <h3 className="heading-font text-2xl font-bold text-white">Join our newsletter</h3>
              <p className="mt-2 text-sm">Get the latest updates on new products and upcoming sales.</p>
            </div>
            <div className="flex w-full max-w-md gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all focus:border-accent focus:bg-white/10"
              />
              <button className="btn-primary flex items-center gap-2 whitespace-nowrap !py-3">
                Subscribe <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-6">
            <Link to="/" className="heading-font text-2xl font-bold text-white tracking-tight">
              ⚡ ElectroMart
            </Link>
            <p className="text-sm leading-relaxed">
              Your premier destination for cutting-edge electronics and tech lifestyle. We bring the future to your doorstep with unmatched quality and service.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <MessageCircle className="h-5 w-5" />, href: '#' },
                { icon: <Camera className="h-5 w-5" />, href: '#' },
                { icon: <Globe className="h-5 w-5" />, href: '#' },
                { icon: <Play className="h-5 w-5" />, href: '#' },
                { icon: <Share2 className="h-5 w-5" />, href: '#' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-gray-400 transition-all hover:bg-accent hover:text-white hover:-translate-y-1"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-8 heading-font text-sm font-bold uppercase tracking-widest text-white">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              {[
                { label: 'About Us', to: '#' },
                { label: 'Store Locations', to: '#' },
                { label: 'Latest Deals', to: '/deals' },
                { label: 'New Arrivals', to: '/products?sort=newest' },
                { label: 'Careers', to: '#' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="transition-colors hover:text-accent flex items-center gap-2 group">
                    <span className="h-1 w-1 rounded-full bg-accent opacity-0 transition-all group-hover:opacity-100" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-8 heading-font text-sm font-bold uppercase tracking-widest text-white">Shop Categories</h4>
            <ul className="space-y-4 text-sm">
              {[
                { label: 'Mobiles', to: '/products?category=Mobiles' },
                { label: 'Laptops', to: '/products?category=Laptops' },
                { label: 'Headphones', to: '/products?category=Headphones' },
                { label: 'Smart Watches', to: '/products?category=Smart%20Watches' },
                { label: 'Accessories', to: '/products?category=Accessories' },
              ].map((cat) => (
                <li key={cat.label}>
                  <Link to={cat.to} className="transition-colors hover:text-accent flex items-center gap-2 group">
                    <span className="h-1 w-1 rounded-full bg-accent opacity-0 transition-all group-hover:opacity-100" />
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-8 heading-font text-sm font-bold uppercase tracking-widest text-white">Get in Touch</h4>
            <ul className="space-y-5 text-sm">
              <li className="flex gap-4 group">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-white">Visit Us</p>
                  <p className="mt-1 text-gray-500">123 Tech Lane, Silicon Valley, CA</p>
                </div>
              </li>
              <li className="flex gap-4 group">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-white">Call Us</p>
                  <p className="mt-1 text-gray-500">+1 (555) 123-4567</p>
                </div>
              </li>
              <li className="flex gap-4 group">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-white">Email Us</p>
                  <p className="mt-1 text-gray-500">support@electromart.com</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs tracking-wide">
          <p>© {currentYear} ElectroMart. All rights reserved. Designed with ❤️ for tech lovers.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
