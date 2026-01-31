import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Deals = () => {
  const handleSearch = (query) => {
    console.log('Search deals:', query);
  };

  const DealCard = ({ deal, index }) => {
    const [ref, isVisible] = useScrollAnimation();
    return (
      <div
        ref={ref}
        className={`bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-500 group ${
          isVisible ? 'fade-up' : 'opacity-0'
        }`}
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        <div className="h-48 bg-gradient-to-br from-secondary/20 via-primary/30 to-secondary/20 flex items-center justify-center relative">
          <div className="absolute top-4 right-4 bg-gradient-to-r from-secondary to-primary text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
            {deal.discount}
          </div>
          <svg className="w-24 h-24 text-primary opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
          </svg>
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-bold mb-3 text-gray-800 group-hover:text-primary transition-colors duration-500">
            {deal.title}
          </h3>
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600 flex items-center gap-2">
              <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Ends in {deal.endsIn}
            </span>
          </div>
          <button className="w-full bg-[linear-gradient(to_right,theme(colors.secondary),theme(colors.primary),theme(colors.secondary),theme(colors.secondary))] bg-[length:300%_100%] bg-left hover:bg-right hover:scale-105 text-white py-3 rounded-lg font-semibold transition-all duration-500 shadow-md border-none">
            Grab This Deal
          </button>
        </div>
      </div>
    );
  };

  const deals = [
    { id: 1, title: 'Summer Sale', discount: '50% OFF', endsIn: '2 days' },
    { id: 2, title: 'Electronics Clearance', discount: '40% OFF', endsIn: '5 days' },
    { id: 3, title: 'Fashion Week Special', discount: '30% OFF', endsIn: '1 day' },
    { id: 4, title: 'Home Essentials', discount: '45% OFF', endsIn: '3 days' },
    { id: 5, title: 'Sports Gear Sale', discount: '35% OFF', endsIn: '4 days' },
    { id: 6, title: 'Beauty Bonanza', discount: '25% OFF', endsIn: '6 days' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary via-primary to-secondary text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4">Hot Deals 🔥</h1>
            <p className="text-xl mb-8 opacity-90">
              Limited time offers you can't miss
            </p>
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {deals.map((deal) => (
            <div
              key={deal.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow group"
            >
              <div className="h-48 bg-gradient-to-br from-secondary/20 via-primary/30 to-secondary/20 flex items-center justify-center relative">
                <div className="absolute top-4 right-4 bg-gradient-to-r from-secondary to-primary text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
                  {deal.discount}
                </div>
                <svg className="w-24 h-24 text-primary opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-gray-800 group-hover:text-primary transition-colors">
                  {deal.title}
                </h3>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-600 flex items-center gap-2">
                    <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Ends in {deal.endsIn}
                  </span>
                </div>
                <button className="w-full bg-gradient-to-r from-secondary to-primary hover:from-primary hover:to-secondary text-white py-3 rounded-lg font-semibold transition-all duration-500 shadow-md border-none">
                  Grab This Deal
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Deal Banner */}
        <div className="mt-16 bg-gradient-to-r from-secondary via-primary to-secondary rounded-lg shadow-2xl p-12 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"></div>
          <div className="relative z-10">
          <h2 className="text-4xl font-bold mb-4">Deal of the Day</h2>
          <p className="text-2xl mb-6 opacity-90">Up to 70% OFF on Selected Items</p>
          <div className="flex justify-center gap-4 mb-8">
            <div className="bg-white/20 rounded-lg p-4 min-w-[80px]">
              <div className="text-3xl font-bold">12</div>
              <div className="text-sm opacity-75">Hours</div>
            </div>
            <div className="bg-white/20 rounded-lg p-4 min-w-[80px]">
              <div className="text-3xl font-bold">34</div>
              <div className="text-sm opacity-75">Minutes</div>
            </div>
            <div className="bg-white/20 rounded-lg p-4 min-w-[80px]">
              <div className="text-3xl font-bold">56</div>
              <div className="text-sm opacity-75">Seconds</div>
            </div>
          </div>
          <button className="bg-white text-secondary hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-500 shadow-lg border-none">
            Shop Now
          </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Deals;
