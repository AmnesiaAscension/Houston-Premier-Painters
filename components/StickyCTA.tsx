
import React from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const StickyCTA: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden p-4 bg-white/80 backdrop-blur-lg border-t border-slate-200 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      <a 
        href={`tel:${BUSINESS_INFO.phoneRaw}`}
        className="flex items-center justify-center gap-3 w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.98] transition-all text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-500/30"
      >
        <Phone className="w-6 h-6 fill-current" />
        Call Now: {BUSINESS_INFO.phone}
      </a>
    </div>
  );
};

export default StickyCTA;
