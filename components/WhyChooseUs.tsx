
import React from 'react';

const features = [
  {
    title: '100% Authentic',
    desc: 'Sourced directly from trusted local producers across the continent.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    title: 'Selected for Quality',
    desc: 'Each item undergoes rigorous inspection for freshness and purity.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    )
  },
  {
    title: 'Nationwide Reach',
    desc: 'No matter where you are in Nigeria, we bring the market to you.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  },
  {
    title: 'WhatsApp Ordering',
    desc: 'Snap a list, send a message, and get a quote in minutes.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    )
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 bg-emerald-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Built on Trust, <br />Seasoned with Integrity.</h2>
            <p className="text-emerald-100 text-lg mb-10 leading-relaxed">
              We understand that food is more than sustenance—it's heritage. That's why we never compromise on the authenticity of our supplies.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, idx) => (
                <div key={idx} className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all">
                  <div className="text-amber-500 mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-display font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-emerald-200/70">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1516594798947-e65505dbb29d?auto=format&fit=crop&q=80&w=800"
              alt="Fresh vegetables"
              className="rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-10 -left-10 bg-amber-500 p-10 rounded-3xl shadow-2xl">
              <div className="text-stone-950 font-display text-5xl font-bold mb-2">10k+</div>
              <div className="text-stone-900 font-semibold uppercase tracking-widest text-xs">Happy Families Served</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
