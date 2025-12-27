
import React from 'react';
import { 
  Home, 
  Warehouse, 
  Paintbrush, 
  Construction, 
  Wrench, 
  Layout, 
  CheckCircle, 
  Clock, 
  ShieldCheck, 
  MapPin 
} from 'lucide-react';
import { Service, FAQItem, Review } from './types';

export const BUSINESS_INFO = {
  name: "Houston Premier Painters",
  phone: "(832) 819-0677",
  phoneRaw: "8328190677",
  city: "Houston",
  state: "TX",
  rating: "5.0",
  offer: "Free Estimate"
};

export const SERVICES: Service[] = [
  {
    title: "Interior Painting",
    description: "Flawless finishes for walls, ceilings, and trim. We treat your home like our own.",
    icon: <Paintbrush className="w-8 h-8 text-blue-600" />
  },
  {
    title: "Exterior Painting",
    description: "Weather-resistant coatings that protect and beautify your Houston property for years.",
    icon: <Home className="w-8 h-8 text-blue-600" />
  },
  {
    title: "Residential Painting",
    description: "Complete home transformations from living rooms to full house repaints.",
    icon: <Layout className="w-8 h-8 text-blue-600" />
  },
  {
    title: "Commercial Painting",
    description: "Professional services for businesses, offices, and retail spaces with minimal disruption.",
    icon: <Warehouse className="w-8 h-8 text-blue-600" />
  },
  {
    title: "Drywall Repair",
    description: "Seamless repairs for holes, cracks, and water damage before we apply the perfect coat.",
    icon: <Wrench className="w-8 h-8 text-blue-600" />
  },
  {
    title: "Cabinet Painting",
    description: "Upgrade your kitchen at a fraction of the cost with our factory-quality cabinet finishes.",
    icon: <Construction className="w-8 h-8 text-blue-600" />
  }
];

export const PROCESS_STEPS = [
  { id: 1, title: "Free Estimate", desc: "We provide a clear, fair, and upfront quote with no hidden fees." },
  { id: 2, title: "Detailed Prep", desc: "Protecting floors, filling holes, and sanding for a smooth finish." },
  { id: 3, title: "Professional Paint", desc: "Precision application using premium paints for lasting results." },
  { id: 4, title: "Final Walkthrough", desc: "We ensure 100% satisfaction before we call the job complete." }
];

export const REVIEWS: Review[] = [
  {
    name: "Michael R.",
    rating: 5,
    text: "Houston Premier Painters were incredibly clean and fast. My living room looks brand new. Highly recommend!",
    date: "2 weeks ago"
  },
  {
    name: "Sarah L.",
    rating: 5,
    text: "The best painters in Houston. They arrived on time every day and the exterior of my house looks amazing.",
    date: "1 month ago"
  },
  {
    name: "David T.",
    rating: 5,
    text: "Great pricing and even better quality. They fixed our drywall and painted our entire kitchen. 5 stars.",
    date: "3 weeks ago"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do you offer free painting estimates?",
    answer: "Yes! We provide 100% free, no-obligation estimates for all residential and commercial projects in Houston."
  },
  {
    question: "Are you licensed and insured painters?",
    answer: "Absolutely. We are fully insured and local to the Houston area, ensuring your property is protected at all times."
  },
  {
    question: "How long does a typical painting project take?",
    answer: "Most interior rooms can be completed in 1-2 days. Full house exteriors typically take 3-5 days, depending on size and weather."
  },
  {
    question: "What areas around Houston do you serve?",
    answer: "We serve the greater Houston area, including Katy, Sugar Land, The Woodlands, Cypress, and Pearland."
  },
  {
    question: "How do you protect my home and clean up after painting?",
    answer: "We use high-quality drop cloths, masking tape, and plastic sheeting to protect all surfaces. We perform a thorough cleanup daily."
  }
];
