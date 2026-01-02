
import React from 'react';

const Delivery: React.FC = () => {
  return (
    <section id="delivery" className="py-24 bg-stone-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block p-4 bg-emerald-100 rounded-2xl text-emerald-900 mb-8">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
          </svg>
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-stone-900 mb-6">Nationwide Delivery</h2>
        <p className="text-xl text-stone-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          From Lagos to Kano, Delta to Abuja—we deliver African foodstuffs to every state in Nigeria. Your location is never a barrier to quality.
        </p>
        
        <div className="bg-white p-1 rounded-3xl shadow-xl overflow-hidden border border-stone-200">
          <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-100">
            <div className="p-10">
              <h3 className="text-lg font-bold text-stone-900 mb-2">Statewide Hubs</h3>
              <p className="text-stone-500 text-sm">Strategically located for faster transit and freshness.</p>
            </div>
            <div className="p-10">
              <h3 className="text-lg font-bold text-stone-900 mb-2">Safe Packaging</h3>
              <p className="text-stone-500 text-sm">Industrial-grade sealing for oils and fragile items.</p>
            </div>
            <div className="p-10">
              <h3 className="text-lg font-bold text-stone-900 mb-2">Real-time Updates</h3>
              <p className="text-stone-500 text-sm">Get tracking notifications via WhatsApp as we move.</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:08036778124"
            className="bg-emerald-900 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:shadow-emerald-900/20 hover:-translate-y-1 transition-all"
          >
            Check Delivery to Your State
          </a>
          <a
            href="https://wa.me/2348036778124"
            className="bg-white border-2 border-stone-200 text-stone-900 px-10 py-4 rounded-full font-bold hover:bg-stone-50 transition-all"
          >
            Chat with Logistics
          </a>
        </div>
      </div>
    </section>
  );
};

export default Delivery;
