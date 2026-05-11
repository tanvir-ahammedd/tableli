import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0A0A0A] text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Newsletter Section */}
        <div className="text-center mb-20 border-b border-white/10 pb-20">
          <h2 className="text-3xl font-serif mb-4">Join the Tableli</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Subscribe to our newsletter and discover new culinary experiences tailored to your taste.
          </p>
          <div className="flex items-center justify-center gap-4 max-w-md mx-auto">
            <Input 
              type="email" 
              placeholder="Email address" 
              className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-accent focus:ring-accent rounded-sm h-12"
            />
            <Button variant="secondary" className="h-12 px-8 rounded-sm font-semibold">
              Subscribe
            </Button>
          </div>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1">
            <span className="font-serif text-3xl font-semibold tracking-wider text-accent mb-6 block">TABLELI</span>
            <p className="text-gray-400 text-sm leading-relaxed">
              Exquisite Private Dining, Tailored to You. We connect you with world-class chefs for unforgettable culinary experiences.
            </p>
            <div className="flex items-center gap-4 mt-6 text-gray-400">
              <a href="#" className="hover:text-accent transition-colors font-semibold">IG</a>
              <a href="#" className="hover:text-accent transition-colors font-semibold">TW</a>
              <a href="#" className="hover:text-accent transition-colors font-semibold">FB</a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6 text-lg">Company</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/chefs" className="hover:text-accent transition-colors">Our Chefs</Link></li>
              <li><Link to="/blog" className="hover:text-accent transition-colors">Blog</Link></li>
              <li><Link to="/careers" className="hover:text-accent transition-colors">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-lg">Support</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/help" className="hover:text-accent transition-colors">Help Center</Link></li>
              <li><Link to="/terms" className="hover:text-accent transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link to="/faq" className="hover:text-accent transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-lg">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-accent" />
                <a href="mailto:hello@tableli.com" className="hover:text-accent transition-colors">hello@tableli.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-accent" />
                <a href="tel:+1234567890" className="hover:text-accent transition-colors">+1 (234) 567-890</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center text-sm text-gray-600 border-t border-white/10 pt-8">
          <p>&copy; {new Date().getFullYear()} Tableli. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
