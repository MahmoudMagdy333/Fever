import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';

const Home = () => {
  const handleSearch = (query) => {
    console.log('Search query:', query);
  };

  const handleFilter = (filters) => {
    console.log('Filters:', filters);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple to-crimson text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Welcome to Fever</h1>
            <p className="text-xl mb-8 opacity-90">
              Discover amazing deals on your favorite products
            </p>
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="container mx-auto px-4 py-8">
        <FilterBar onFilterChange={handleFilter} />
      </section>

      {/* Featured Images Section */}
      <section className="container mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Featured Products
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow cursor-pointer"
            >
              <div className="h-64 bg-gradient-to-br from-purple/20 to-crimson/20 flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-24 h-24 mx-auto text-purple opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="mt-2 text-gray-400 text-sm">Product Image {item}</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-800">Product {item}</h3>
                <p className="text-gray-600 mb-4">
                  Amazing product with incredible features and unbeatable value.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-crimson">$99.99</span>
                  <button className="bg-purple hover:bg-crimson text-white px-6 py-2 rounded-lg transition-colors font-semibold">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Image Gallery Section */}
      <section className="container mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Browse Our Collection
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div
              key={item}
              className="aspect-square bg-gradient-to-br from-purple/10 to-crimson/10 rounded-lg hover:scale-105 transition-transform cursor-pointer flex items-center justify-center"
            >
              <svg className="w-16 h-16 text-purple opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
