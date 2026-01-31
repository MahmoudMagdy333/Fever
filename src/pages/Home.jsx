import FilterBar from '../components/FilterBar';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { toggleFavorite } from '../store/favoritesSlice';

const Home = () => {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.items);

  const handleSearch = (query) => {
    console.log('Search query:', query);
  };

  const handleFilter = (filters) => {
    console.log('Filters:', filters);
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  const handleToggleFavorite = (product) => {
    dispatch(toggleFavorite(product));
  };

  const ProductCard = ({ item, index }) => {
    const [ref, isVisible] = useScrollAnimation();
    const product = {
      id: item,
      title: `Product ${item}`,
      price: 99.99,
      image: '',
    };
    const isFavorite = favorites.some((fav) => fav.id === product.id);

    return (
      <div
        ref={ref}
        key={item}
        className={`bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-500 cursor-pointer ${
          isVisible ? 'fade-up' : 'opacity-0'
        }`}
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        <div className="h-64 bg-gradient-to-br from-secondary/20 via-primary/30 to-secondary/20 flex items-center justify-center relative">
          <button 
            onClick={() => handleToggleFavorite(product)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/50 hover:bg-white transition-all duration-500 border-none transform-gpu"
          >
            <svg className={`w-6 h-6 ${isFavorite ? 'text-red-500' : 'text-gray-500'}`} fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </button>
          <div className="text-center">
            <svg className="w-24 h-24 mx-auto text-primary opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
            <span className="text-2xl font-bold text-secondary">$99.99</span>
            <button 
              onClick={() => handleAddToCart(product)}
              className="p-2 rounded-full bg-[linear-gradient(to_right,theme(colors.secondary),theme(colors.primary),theme(colors.secondary),theme(colors.secondary))] bg-[length:300%_100%] bg-left hover:bg-right hover:scale-110 text-white transition-all duration-500 border-none transform-gpu will-change-transform"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary via-primary to-secondary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Welcome to Fever</h1>
            <p className="text-xl mb-8 opacity-90">
              Discover amazing deals on your favorite products
            </p>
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
          {[1, 2, 3, 4, 5, 6].map((item, index) => (
            <ProductCard key={item} item={item} index={index} />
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
              className="aspect-square bg-gradient-to-br from-secondary/10 via-primary/15 to-secondary/10 rounded-lg hover:scale-105 transition-transform cursor-pointer flex items-center justify-center shadow-md hover:shadow-xl"
            >
              <svg className="w-16 h-16 text-primary opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
