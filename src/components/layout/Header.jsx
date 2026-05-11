import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

export default function Header() {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Browse Chefs', path: '/browse-chefs' },
    { name: 'How it works', path: '/how-it-works' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-white/20">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          {/* Using a simple text logo with Playfair Display to mimic the design */}
          <span className="font-serif text-2xl font-semibold tracking-wider text-primary-900">TABLELI</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-sm font-medium text-gray-700 hover:text-primary-900 transition-colors cursor-pointer"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-medium text-gray-700 hover:text-primary-900 transition-colors">
            Login
          </Link>
          <Link to="/signup">
            <Button variant="primary" size="sm" className="rounded-full px-6">
              Sign up
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
