import { useState } from 'react';

const FilterBar = ({ onFilterChange }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedGender, setSelectedGender] = useState('all');

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'perfumes', label: 'Perfumes' },
    { value: 'clothes', label: 'Clothes' },
  ];

  const handleFilterUpdate = (newFilters) => {
    if (onFilterChange) {
      onFilterChange(newFilters);
    }
  };

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setSelectedCategory(value);
    // Reset sub-filters when category changes
    setSelectedType('all');
    setSelectedGender('all');
    handleFilterUpdate({ 
      category: value, 
      priceFrom, 
      priceTo,
      type: 'all',
      gender: 'all' 
    });
  };

  const handlePriceChange = (type, value) => {
    if (type === 'from') setPriceFrom(value);
    else setPriceTo(value);
    
    handleFilterUpdate({ 
      category: selectedCategory, 
      priceFrom: type === 'from' ? value : priceFrom, 
      priceTo: type === 'to' ? value : priceTo,
      type: selectedType,
      gender: selectedGender
    });
  };

  const handleTypeChange = (e) => {
    const value = e.target.value;
    setSelectedType(value);
    handleFilterUpdate({ 
      category: selectedCategory, 
      priceFrom, 
      priceTo,
      type: value,
      gender: selectedGender
    });
  };

  const handleGenderChange = (e) => {
    const value = e.target.value;
    setSelectedGender(value);
    handleFilterUpdate({ 
      category: selectedCategory, 
      priceFrom, 
      priceTo,
      type: selectedType,
      gender: value
    });
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setPriceFrom('');
    setPriceTo('');
    setSelectedType('all');
    setSelectedGender('all');
    handleFilterUpdate({ 
      category: 'all', 
      priceFrom: '', 
      priceTo: '',
      type: 'all',
      gender: 'all' 
    });
  };

  return (
    <div className="bg-white py-4 px-6 rounded-lg shadow-md mb-8">
      <div className="flex flex-wrap gap-4 items-center justify-center">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          <span className="text-gray-700 font-semibold">Filters:</span>
        </div>

        {/* Category Select */}
        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
          className="px-4 py-2 border-2 border-gray-200 rounded-md focus:border-primary focus:outline-none cursor-pointer"
        >
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>

        {/* Dynamic Filters based on Category */}
        {selectedCategory === 'clothes' && (
          <select
            value={selectedType}
            onChange={handleTypeChange}
            className="px-4 py-2 border-2 border-gray-200 rounded-md focus:border-primary focus:outline-none cursor-pointer"
          >
            <option value="all">All Clothing</option>
            <option value="hoodies">Hoodies</option>
            <option value="tshirts">T-Shirts</option>
          </select>
        )}

        {selectedCategory === 'perfumes' && (
          <select
            value={selectedGender}
            onChange={handleGenderChange}
            className="px-4 py-2 border-2 border-gray-200 rounded-md focus:border-primary focus:outline-none cursor-pointer"
          >
            <option value="all">All Scents</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="unisex">Unisex</option>
          </select>
        )}

        {/* Price Range Inputs (EGP) */}
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min EGP"
            value={priceFrom}
            onChange={(e) => handlePriceChange('from', e.target.value)}
            className="w-24 px-3 py-2 border-2 border-gray-200 rounded-md focus:border-primary focus:outline-none"
          />
          <span className="text-gray-500">-</span>
          <input
            type="number"
            placeholder="Max EGP"
            value={priceTo}
            onChange={(e) => handlePriceChange('to', e.target.value)}
            className="w-24 px-3 py-2 border-2 border-gray-200 rounded-md focus:border-primary focus:outline-none"
          />
        </div>

        <button
          onClick={clearFilters}
          className="px-4 py-2 bg-[linear-gradient(to_right,theme(colors.secondary),theme(colors.primary),theme(colors.secondary),theme(colors.secondary))] bg-[length:300%_100%] bg-left hover:bg-right hover:scale-105 text-white border-none rounded-md transition-all duration-500 font-semibold transform-gpu will-change-transform"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
