import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import SearchBar from './SearchBar';

const Navbar = () => {
  const location = useLocation();
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  
  const isActive = (path) => {
    return location.pathname === path;
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Categories', path: '/categories' },
    { name: 'Deals', path: '/deals' },
    { name: 'Favorites', path: '/favorites' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-gradient-to-r from-white via-primary/5 to-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="w-1/4">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
              Fever
            </Link>
          </div>
          
          <div className="w-1/2 flex justify-center">
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => {
                const isDropdown = link.name === 'Categories' || link.name === 'Deals';
                
                return (
                  <div key={link.path} className="relative group/dropdown">
                    <Link
                      to={link.path}
                      className={`relative group text-gray-700 transition-colors duration-500 flex items-center gap-1 ${
                        isActive(link.path) ? 'text-secondary font-semibold' : 'hover:text-primary'
                      }`}
                    >
                      <span>{link.name}</span>
                      {isDropdown && (
                        <svg className="w-4 h-4 transition-transform duration-300 group-hover/dropdown:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      )}
                      <span
                        className={`absolute bottom-0 left-0 w-full h-0.5 bg-primary transform scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ${
                          isActive(link.path) ? 'scale-x-100' : ''
                        }`}
                      ></span>
                    </Link>

                    {/* Mega Menu Dropdown */}
                    {isDropdown && (
                      <div className="fixed top-16 left-0 w-full bg-white shadow-xl opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-300 transform translate-y-2 group-hover/dropdown:translate-y-0 z-50 border-t border-gray-100">
                        <div className="container mx-auto px-4 py-8">
                          <h3 className="text-xl font-bold text-gray-800 mb-6 border-b pb-2">
                             {link.name === 'Categories' ? 'Shop by Category' : 'Featured Deals'}
                          </h3>
                          <div className="grid grid-cols-2 gap-8">
                            <Link 
                              to={`${link.path}?category=perfumes`}
                              className="block p-6 rounded-xl hover:bg-gray-50 transition-colors group/item relative overflow-hidden border border-gray-100"
                            >
                                <div className="relative z-10 flex items-center gap-4">
                                   <div className="p-3 bg-secondary/10 rounded-full text-secondary group-hover/item:bg-white group-hover/item:text-primary transition-colors duration-500">
                                     <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                                   </div>
                                   <div>
                                     <h4 className="text-xl font-bold text-gray-800 mb-1 group-hover/item:text-secondary transition-colors">Perfumes</h4>
                                     <p className="text-gray-500 text-sm">Discover our exclusive fragrance collection</p>
                                   </div>
                                </div>
                                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-secondary to-primary transform scale-x-0 group-hover/item:scale-x-100 transition-transform duration-500 origin-left"></div>
                            </Link>

                            <Link 
                              to={`${link.path}?category=clothes`}
                              className="block p-6 rounded-xl hover:bg-gray-50 transition-colors group/item relative overflow-hidden border border-gray-100"
                            >
                                <div className="relative z-10 flex items-center gap-4">
                                   <div className="p-3 bg-primary/10 rounded-full text-primary group-hover/item:bg-white group-hover/item:text-secondary transition-colors duration-500">
                                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                                   </div>
                                   <div>
                                     <h4 className="text-xl font-bold text-gray-800 mb-1 group-hover/item:text-secondary transition-colors">Clothes</h4>
                                     <p className="text-gray-500 text-sm">Explore trending fashion and style</p>
                                   </div>
                                </div>
                                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-secondary to-primary transform scale-x-0 group-hover/item:scale-x-100 transition-transform duration-500 origin-left"></div>
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="w-1/4 flex items-center justify-end gap-4">
            <SearchBar />
            <Link to="/cart" className="relative group">
              <div className="p-2 rounded-full hover:bg-primary/10 transition-all duration-500">
                <svg className="w-6 h-6 text-gray-700 group-hover:text-primary transition-colors duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {totalQuantity > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-secondary to-primary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg">
                    {totalQuantity}
                  </span>
                )}
              </div>
            </Link>

            {/* Mobile menu button */}
            <button className="md:hidden text-gray-700 hover:text-primary transition-all duration-500 border-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
