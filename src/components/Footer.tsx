import { Mail, Phone, MapPin, MessageCircle, Globe, Camera, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-20 bg-bg-dark pt-16 pb-8 text-gray-400">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="heading-font text-2xl font-bold text-white">⚡ ElectroMart</h3>
            <p className="text-sm leading-relaxed">
              Your one-stop destination for the latest in tech and electronics. Quality products, lightning-fast delivery.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors"><MessageCircle className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Globe className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Camera className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Briefcase className="h-5 w-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 heading-font font-bold text-white uppercase tracking-wider text-sm">Shop</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/products?category=Mobiles" className="hover:text-white transition-colors">Mobiles</Link></li>
              <li><Link to="/products?category=Laptops" className="hover:text-white transition-colors">Laptops</Link></li>
              <li><Link to="/products?category=Headphones" className="hover:text-white transition-colors">Headphones</Link></li>
              <li><Link to="/products?category=Accessories" className="hover:text-white transition-colors">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 heading-font font-bold text-white uppercase tracking-wider text-sm">Support</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 heading-font font-bold text-white uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3"><MapPin className="h-5 w-5 text-accent shrink-0" /> <span>123 Tech Lane, Silicon Valley, CA</span></li>
              <li className="flex gap-3"><Phone className="h-5 w-5 text-accent shrink-0" /> <span>+1 (555) 123-4567</span></li>
              <li className="flex gap-3"><Mail className="h-5 w-5 text-accent shrink-0" /> <span>support@electromart.com</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2024 ElectroMart. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
