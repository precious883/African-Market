
import React from 'react';

const categories = [
  {
    title: 'African Spices',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800',
    description: 'Aromatic blends and pure seasonings for authentic flavor.'
  },
  {
    title: 'Grains & Staples',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800',
    description: 'The foundation of every meal: Garri, Rice, Beans and more.'
  },
  {
    title: 'Soup Ingredients',
    image: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&q=80&w=800',
    description: 'Dried fish, stockfish, periwinkles, and essential oils.'
  },
  {
    title: 'Dry & Fresh Produce',
    image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800',
    description: 'Yams, plantains, and nutrient-rich seasonal vegetables.'
  },
  {
    title: 'Traditional Cookware',
    image: 'https://images.unsplash.com/photo-1591189863430-ab87e120f312?auto=format&fit=crop&q=80&w=800',
    description: 'Mortars, clay pots, and traditional cooking essentials.'
  },
  {
    title: 'Premium Palm Oil',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=800',
    description: 'Pure, unadulterated red oil from the finest plantations.'
  }
];

const Products: React.FC = () => {
  return (
    <section id="categories" className="py-24 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-stone-900 mb-4">Our Specialties</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Browse our curated selection of high-grade African food items. We source the best so you can cook the best.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group relative h-[450px] overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <img
                src={category.image}
                alt={category.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 transform transition-transform duration-500 group-hover:-translate-y-2">
                <h3 className="text-2xl font-display font-bold text-white mb-2">{category.title}</h3>
                <p className="text-stone-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {category.description}
                </p>
                <a 
                  href="https://wa.me/2348036778124"
                  className="inline-flex items-center text-amber-500 font-semibold text-sm group-hover:translate-x-2 transition-transform"
                >
                  Order Category
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-stone-500 font-medium mb-6">Don't see what you're looking for?</p>
          <a
            href="https://wa.me/2348036778124"
            className="inline-block border-2 border-emerald-900 text-emerald-900 px-8 py-3 rounded-full font-bold hover:bg-emerald-900 hover:text-white transition-all"
          >
            Inquire About Custom Orders
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;
