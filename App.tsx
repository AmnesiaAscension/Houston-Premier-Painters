
import React, { useEffect } from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';
import Section from './components/Section';
import { REVIEWS, BUSINESS_INFO } from './constants';
import { Star, ShieldCheck, Award, ThumbsUp, Map, Phone } from 'lucide-react';

const App: React.FC = () => {
  // Simple scroll reveal logic
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Top Navbar Placeholder */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm px-4 md:px-8 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
            HOUSTON PREMIER <span className="text-blue-600 uppercase">Painters</span>
          </div>
          <a 
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="hidden md:flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors"
          >
            <Phone className="w-4 h-4 fill-current" />
            {BUSINESS_INFO.phone}
          </a>
          <a 
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="md:hidden flex items-center gap-2 text-blue-600 font-bold"
          >
            <Phone className="w-5 h-5 fill-current" />
            Call
          </a>
        </div>
      </nav>

      <Hero />

      {/* Trust Signals Banner */}
      <div className="bg-white border-y border-slate-100 py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center">
            <ShieldCheck className="w-8 h-8 text-blue-600 mb-2" />
            <span className="font-bold text-slate-900">Fully Insured</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Award className="w-8 h-8 text-blue-600 mb-2" />
            <span className="font-bold text-slate-900">Local Houston Biz</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Star className="w-8 h-8 text-blue-600 mb-2" />
            <span className="font-bold text-slate-900">5.0 Google Rating</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <ThumbsUp className="w-8 h-8 text-blue-600 mb-2" />
            <span className="font-bold text-slate-900">Free Estimates</span>
          </div>
        </div>
      </div>

      <Services />

      {/* Why Choose Us */}
      <Section className="bg-slate-50" id="why-choose-us">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Why Houston Homeowners Choose Us</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                  <Star className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-1">Reliability You Can Trust</h4>
                  <p className="text-slate-600">We show up on time, every time. Our professional crew respects your schedule and property.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-1">Premium Quality, Fair Price</h4>
                  <p className="text-slate-600">We use only high-grade paints from Sherwin-Williams and Benjamin Moore to ensure a lasting finish.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                  <ThumbsUp className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-1">Clean Completion Guarantee</h4>
                  <p className="text-slate-600">We won't leave a mess. Our thorough cleanup process means your home is move-in ready the second we're done.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl relative">
            <img 
              src="https://picsum.photos/seed/interior/800/600" 
              alt="Beautiful interior painting" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-blue-600/10"></div>
          </div>
        </div>
      </Section>

      {/* Service Area */}
      <Section id="service-area" className="bg-white">
        <div className="flex flex-col md:flex-row items-center gap-12 p-8 md:p-16 rounded-3xl bg-blue-600 text-white">
          <div className="md:w-1/2">
             <Map className="w-16 h-16 mb-6 opacity-80" />
             <h2 className="text-3xl md:text-4xl font-bold mb-6">Serving the Greater Houston Area</h2>
             <p className="text-blue-100 mb-8 text-lg">
                Based right here in Houston, we proudly serve local neighborhoods and surrounding cities. 
                Whether you're in the Heights, Memorial, or Sugar Land, we're your local painting pros.
             </p>
             <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2"><div className="w-2 h-2 bg-blue-300 rounded-full"></div> Houston Heights</div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 bg-blue-300 rounded-full"></div> Memorial</div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 bg-blue-300 rounded-full"></div> Sugar Land</div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 bg-blue-300 rounded-full"></div> Katy</div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 bg-blue-300 rounded-full"></div> The Woodlands</div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 bg-blue-300 rounded-full"></div> Cypress</div>
             </div>
          </div>
          <div className="md:w-1/2 w-full h-64 md:h-96 rounded-2xl overflow-hidden bg-white/10 flex items-center justify-center border border-white/20">
             <div className="text-center p-8">
                <div className="text-5xl font-black mb-4 tracking-tighter italic">HOUSTON PROS</div>
                <p className="font-bold text-blue-200">Local Experts Since Day One</p>
             </div>
          </div>
        </div>
      </Section>

      <Process />

      {/* Testimonials */}
      <Section id="reviews" className="bg-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">What Your Neighbors Are Saying</h2>
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
            </div>
            <span className="text-slate-900 font-bold text-xl">5.0 / 5.0 Rating</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <div key={index} className="p-8 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-slate-600 italic leading-relaxed mb-6">"{review.text}"</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  {review.name[0]}
                </div>
                <div>
                  <div className="font-bold text-slate-900">{review.name}</div>
                  <div className="text-slate-500 text-xs uppercase tracking-wider">{review.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <FAQ />

      {/* Final CTA Banner */}
      <Section className="bg-blue-600 text-white text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-8 leading-tight">Ready for a Fresh Coat of Paint?</h2>
        <p className="text-blue-100 text-xl mb-12 max-w-2xl mx-auto">
          Contact Houston's most trusted painters today for your zero-cost, no-obligation estimate.
        </p>
        <a 
          href={`tel:${BUSINESS_INFO.phoneRaw}`}
          className="inline-flex items-center justify-center gap-3 bg-white text-blue-600 hover:bg-blue-50 px-10 py-5 rounded-2xl font-black text-2xl shadow-2xl transition-all hover:scale-105 active:scale-95"
        >
          <Phone className="w-8 h-8 fill-current" />
          Call {BUSINESS_INFO.phone}
        </a>
        <p className="mt-8 text-blue-200 font-medium">Free Estimates • Professional Service • Local Experts</p>
      </Section>

      <Footer />
      <StickyCTA />
    </div>
  );
};

export default App;
