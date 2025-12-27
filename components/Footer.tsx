
import React from 'react';
import { Phone, Mail, MapPin, Clock, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-32 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-2xl font-black text-white mb-6 tracking-tight">
              HOUSTON PREMIER <span className="text-blue-500">PAINTERS</span>
            </h2>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Professional interior and exterior painting services for homeowners and businesses across Houston, TX. 
              Quality work, fair prices, and 100% satisfaction guaranteed.
            </p>
            <div className="flex gap-1 text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              <span className="ml-2 text-white font-bold">5.0 Rating</span>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                  <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                  <span className="font-bold text-white">{BUSINESS_INFO.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
                <span className="text-slate-400">Serving Houston & Surrounding Areas</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-blue-500 shrink-0" />
                <div className="text-slate-400 text-sm">
                   Mon-Sat: Closes 6 PM<br />
                   Sun: 12 PM - 6 PM
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Popular Services</h3>
            <ul className="space-y-3 text-slate-400">
              <li>Interior Repaints</li>
              <li>Exterior Coatings</li>
              <li>Cabinet Refinishing</li>
              <li>Drywall Restoration</li>
              <li>Commercial Projects</li>
              <li>Residential Maintenance</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Local Service Areas</h3>
            <ul className="space-y-3 text-slate-400">
              <li>Houston Heights</li>
              <li>Memorial</li>
              <li>Sugar Land</li>
              <li>Katy</li>
              <li>The Woodlands</li>
              <li>Pearland</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm text-center">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
