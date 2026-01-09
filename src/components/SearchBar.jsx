import { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  return (
    <form onSubmit={handleSearch} className="w-full max-w-3xl mx-auto">
      <div className="flex items-center bg-white rounded-lg shadow-lg overflow-hidden border-2 border-gray-100 hover:border-purple transition-colors">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search products, categories, or deals..."
          className="flex-1 px-6 py-4 text-gray-700 focus:outline-none text-lg"
        />
        <button
          type="submit"
          className="bg-crimson hover:bg-purple text-white px-8 py-4 transition-colors flex items-center gap-2"
        >
          <svg 
            className="w-5 h-5" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
            />
          </svg>
          <span className="font-semibold">Search</span>
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
