
import React from 'react';
import Section from './Section';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <Section id="services" className="bg-white">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Professional Services</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          We provide comprehensive painting solutions tailored to Houston's unique homes and businesses.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, index) => (
          <div 
            key={index} 
            className="group p-8 bg-slate-50 rounded-2xl border border-slate-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
          >
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
              {service.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
            <p className="text-slate-600 leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Services;
