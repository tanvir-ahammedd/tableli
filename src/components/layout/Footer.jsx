import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Share2, Rss } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0A0A0A] text-white pt-12 md:pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
          <div className="col-span-2 md:col-span-1">
            <img 
              src="/footer_logo.png" 
              alt="Tableli Logo" 
              className="w-40 h-40 object-contain mb-8 -ml-4" 
            />
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-xs">
              The world's most exclusive marketplace for private culinary experiences.
            </p>
            <div className="flex items-center gap-4 text-gray-400">
              <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <Share2 size={16} />
              </button>
              <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <Rss size={16} />
              </button>
              <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <Mail size={16} />
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-8 text-xs tracking-[0.2em] uppercase text-gray-500">Discover</h4>
            <ul className="space-y-4 text-[10px] font-medium tracking-wide text-gray-500">
              <li><Link to="/browse-chefs" className="hover:text-white transition-colors">Browse Chefs</Link></li>
              <li><Link to="/experience-types" className="hover:text-white transition-colors">Experience Types</Link></li>
              <li><Link to="/gift-cards" className="hover:text-white transition-colors">Gift Cards</Link></li>
              <li><Link to="/corporate-events" className="hover:text-white transition-colors">Corporate Events</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 text-xs tracking-[0.2em] uppercase text-gray-500">Support</h4>
            <ul className="space-y-4 text-[10px] font-medium tracking-wide text-gray-500">
              <li><Link to="/help" className="hover:text-white transition-colors">Help Center</Link></li>
              <li><Link to="/safety" className="hover:text-white transition-colors">Safety Guidelines</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="flex flex-col items-end">
            <Link 
              to="/contact" 
              className="px-6 py-3 border border-white/20 text-[10px] font-bold tracking-[0.1em] uppercase text-gray-400 hover:border-white hover:text-white transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <div className="text-center text-[10px] tracking-widest text-gray-600 border-t border-white/5 pt-12">
          <p>&copy; {new Date().getFullYear()} Epicure Private Dining. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
