import { useState } from 'react';

const FilterBar = ({ onFilterChange }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'fashion', label: 'Fashion' },
    { value: 'home', label: 'Home & Living' },
    { value: 'sports', label: 'Sports' },
  ];

  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: '0-50', label: 'Under $50' },
    { value: '50-100', label: '$50 - $100' },
    { value: '100-200', label: '$100 - $200' },
    { value: '200+', label: '$200+' },
  ];

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setSelectedCategory(value);
    if (onFilterChange) {
      onFilterChange({ category: value, priceRange });
    }
  };

  const handlePriceChange = (e) => {
    const value = e.target.value;
    setPriceRange(value);
    if (onFilterChange) {
      onFilterChange({ category: selectedCategory, priceRange: value });
    }
  };

  return (
    <div className="bg-white py-4 px-6 rounded-lg shadow-md mb-8">
      <div className="flex flex-wrap gap-4 items-center justify-center">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          <span className="text-gray-700 font-semibold">Filters:</span>
        </div>

        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
          className="px-4 py-2 border-2 border-gray-200 rounded-md focus:border-purple focus:outline-none cursor-pointer"
        >
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>

        <select
          value={priceRange}
          onChange={handlePriceChange}
          className="px-4 py-2 border-2 border-gray-200 rounded-md focus:border-purple focus:outline-none cursor-pointer"
        >
          {priceRanges.map((range) => (
            <option key={range.value} value={range.value}>
              {range.label}
            </option>
          ))}
        </select>

        <button
          onClick={() => {
            setSelectedCategory('all');
            setPriceRange('all');
            if (onFilterChange) {
              onFilterChange({ category: 'all', priceRange: 'all' });
            }
          }}
          className="px-4 py-2 text-crimson hover:text-white hover:bg-crimson border-2 border-crimson rounded-md transition-colors font-semibold"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
