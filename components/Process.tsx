
import React from 'react';
import Section from './Section';
import { PROCESS_STEPS, BUSINESS_INFO } from '../constants';
import { Phone } from 'lucide-react';

const Process: React.FC = () => {
  return (
    <Section id="process" className="bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-blue-500 to-transparent"></div>
      </div>
      
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Proven Process</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          We follow a strict standard of excellence to ensure a stress-free experience from start to finish.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-8 relative z-10">
        {PROCESS_STEPS.map((step, index) => (
          <div key={step.id} className="relative text-center">
            {/* Connector line for desktop */}
            {index < PROCESS_STEPS.length - 1 && (
              <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-blue-900 border-t border-dashed border-blue-500/30"></div>
            )}
            
            <div className="w-20 h-20 bg-blue-600/20 text-blue-400 rounded-full flex items-center justify-center text-3xl font-black mb-6 mx-auto border-2 border-blue-500/30">
              {step.id}
            </div>
            <h3 className="text-xl font-bold mb-3">{step.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {step.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-20 text-center">
        <a 
          href={`tel:${BUSINESS_INFO.phoneRaw}`}
          className="inline-flex items-center gap-3 bg-white text-slate-900 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold text-lg transition-all"
        >
          <Phone className="w-5 h-5 fill-current text-blue-600" />
          Call for your Free Estimate
        </a>
      </div>
    </Section>
  );
};

export default Process;
