import React, { useState } from 'react';
import { Mail, Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const footerLinks = {
    Company: ['About Us', 'Careers', 'Press', 'Blog'],
    Support: ['Help Center', 'Contact Us', 'FAQ', 'Status'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Compliance'],
    Features: ['Streaming', 'Download', 'Profiles', 'Parental Controls'],
  };
 
  const socialLinks = [
    { icon: Facebook, url: '#', label: 'Facebook' },
    { icon: Twitter, url: '#', label: 'Twitter' },
    { icon: Instagram, url: '#', label: 'Instagram' },
    { icon: Youtube, url: '#', label: 'YouTube' },
    { icon: Linkedin, url: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-black/80 border-t border-white/10 mt-12">
      {/* Newsletter Section */}
      <div className="px-6 md:px-12 py-12 border-b border-white/10">
        <div className="max-w-md mx-auto md:mx-0">
          <h3 className="text-white font-bold text-lg mb-3">Stay Updated</h3>
          <p className="text-white/60 text-sm mb-4">
            Subscribe to our newsletter for exclusive content and early access to new releases.
          </p>

          <form onSubmit={handleSubscribe} className="flex gap-2">
            <div className="flex-1 relative">
              <Mail size={18} className="absolute left-3 top-3 text-white/50" />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition"
                required
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2 bg-primary text-black font-bold rounded-lg hover:bg-yellow-400 transition transform hover:scale-105"
            >
              Subscribe
            </button>
          </form>

          {subscribed && (
            <p className="text-primary text-sm mt-2">✓ Thanks for subscribing!</p>
          )}
        </div>
      </div>

      {/* Links Section */}
      <div className="px-6 md:px-12 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-white font-bold mb-4">{category}</h4>
                <ul className="space-y-2">
                  {links.map((link, index) => (
                    <li key={`${category}-${index}`}>
                      <a href="#" className="text-white/60 hover:text-primary transition text-sm">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4 mb-8 pb-8 border-b border-white/10">
            {socialLinks.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-primary hover:text-black transition"
                title={label}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          {/* Bottom Info */}
          <div className="flex flex-col md:flex-row justify-between items-center text-white/50 text-sm">
            <p>&copy; 2024 MovieHub. All rights reserved.</p>
            <p>Made with ❤️ for movie lovers worldwide</p>
          </div>
        </div>
      </div>

      {/* Floating Language Selector */}
      <div className="fixed bottom-4 right-4 z-40">
        <select
          className="px-3 py-2 bg-primary text-black font-bold rounded-lg border-none cursor-pointer hover:bg-yellow-400 transition focus:outline-none focus:ring-2 focus:ring-white"
          defaultValue="en"
        >
          <option value="en">English</option>
          <option value="es">Español</option>
          <option value="fr">Français</option>
          <option value="de">Deutsch</option>
        </select>
      </div>
    </footer>
  );
}
