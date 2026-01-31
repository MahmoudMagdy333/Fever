import { useState } from 'react';
import FilterBar from '../components/FilterBar';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Categories = () => {
  const [filters, setFilters] = useState({ category: 'all', priceRange: 'all' });

  const CategoryCard = ({ category, index }) => {
    const [ref, isVisible] = useScrollAnimation();
    return (
      <div
        ref={ref}
        className={`bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer group overflow-hidden ${
          isVisible ? 'fade-up' : 'opacity-0'
        }`}
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        <div className="p-8 text-center">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-secondary/20 via-primary/30 to-secondary/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-md">
            <svg className="w-12 h-12 text-primary group-hover:text-secondary transition-colors duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {category.icon}
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-2 text-gray-800 group-hover:text-primary transition-colors duration-500">
            {category.name}
          </h3>
          <p className="text-gray-600 mb-4">{category.count} products</p>
          <button className="bg-[linear-gradient(to_right,theme(colors.secondary),theme(colors.primary),theme(colors.secondary),theme(colors.secondary))] bg-[length:300%_100%] bg-left hover:bg-right hover:scale-105 text-white px-6 py-2 rounded-lg transition-all duration-500 font-semibold shadow-md border-none">
            Explore
          </button>
        </div>
      </div>
    );
  };

  const categories = [
    {
      id: 1,
      name: 'Perfumes',
      count: 120,
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      ),
    },
    {
      id: 2,
      name: 'Clothes',
      count: 350,
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold text-center mb-4 text-gray-800">
          Shop by <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">Category</span>
        </h1>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Browse our wide selection of products
        </p>

        <FilterBar onFilterChange={setFilters} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
