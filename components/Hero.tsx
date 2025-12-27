
import React from 'react';
import { Phone, Star, ShieldCheck, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-20 pb-16 md:pt-32 md:pb-28 overflow-hidden bg-slate-50">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 opacity-10 pointer-events-none hidden lg:block">
         <div className="w-[600px] h-[600px] rounded-full bg-blue-500 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold mb-6">
              <Star className="w-4 h-4 fill-current" />
              <span>Top Rated Houston Painters</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
              Professional Painters Serving <span className="text-blue-600">Houston, TX</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0">
              Trusted local experts providing premium interior and exterior painting. 
              Clean, timely, and fair pricing. Get your home looking new again today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-xl transition-all hover:scale-105 active:scale-95 shadow-xl shadow-blue-600/20"
              >
                <Phone className="w-6 h-6 fill-current" />
                Call Now: {BUSINESS_INFO.phone}
              </a>
              <div className="flex items-center justify-center gap-4 bg-white px-6 py-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-left">
                  <div className="text-xs uppercase tracking-wider text-slate-500 font-bold">Limited Offer</div>
                  <div className="text-lg font-bold text-slate-900">FREE ESTIMATE</div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-6 text-slate-500 text-sm font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-green-500" />
                <span>Fully Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-500" />
                <span>Houston Owned & Operated</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-400">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span>5.0 Rating</span>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://picsum.photos/seed/paint/800/1000" 
                alt="Painter at work" 
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Float badge */}
            <div className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs">
              <div className="flex gap-1 text-yellow-400 mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm italic text-slate-600">"They were so clean and professional. Our house looks incredible!"</p>
              <p className="text-xs font-bold mt-2">— Local Houston Client</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
