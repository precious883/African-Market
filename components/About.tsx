
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-amber-100 rounded-full blur-3xl opacity-50"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1544333323-53740e603750?auto=format&fit=crop&q=80&w=1000"
                alt="Market Stall"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-emerald-900 text-white p-8 rounded-2xl shadow-xl max-w-xs hidden sm:block">
              <p className="font-display text-2xl mb-2 italic">"From the market, with love."</p>
              <div className="w-12 h-1 bg-amber-500 rounded-full"></div>
            </div>
          </div>
          
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-stone-900 leading-tight">
              Purity in Every Grain, <br />
              <span className="text-emerald-900">Authenticity</span> in Every Drop.
            </h2>
            <div className="space-y-6 text-lg text-stone-600 leading-relaxed">
              <p>
                African Market supplies high-quality African foodstuffs and ingredients to homes and businesses across Nigeria. We pride ourselves on authenticity, freshness, and reliable nationwide delivery.
              </p>
              <p>
                Our team carefully selects every ingredient, ensuring you get the same quality you'd find in the most vibrant local markets. We bridge the gap between rural production and urban dining tables.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <p className="text-4xl font-display font-bold text-emerald-900">100%</p>
                <p className="text-stone-500 uppercase tracking-wider text-sm font-semibold">Natural & Fresh</p>
              </div>
              <div>
                <p className="text-4xl font-display font-bold text-emerald-900">36+</p>
                <p className="text-stone-500 uppercase tracking-wider text-sm font-semibold">States Delivered</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
