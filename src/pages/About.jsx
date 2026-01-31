const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-center mb-8 text-gray-800">
            About <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">Fever</span>
          </h1>
          
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-semibold mb-6 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">Our Story</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Fever was founded with a simple mission: to bring you the hottest deals and 
              products at unbeatable prices. We believe shopping should be exciting, 
              convenient, and rewarding.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Our team works tirelessly to curate the best selection of products across 
              multiple categories, ensuring quality and value in every purchase.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-crimson/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-crimson" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Quality</h3>
              <p className="text-gray-600">Only the best products make it to our platform</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Value</h3>
              <p className="text-gray-600">Competitive prices that can't be beaten</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Speed</h3>
              <p className="text-gray-600">Fast shipping and reliable delivery</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-secondary via-primary to-secondary rounded-lg shadow-lg p-8 text-white text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"></div>
            <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Join the Fever Community</h2>
            <p className="text-lg mb-6 opacity-90">
              Thousands of satisfied customers trust us for their shopping needs
            </p>
            <button className="bg-white text-secondary hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-all duration-500 shadow-lg border-none">
              Start Shopping Now
            </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
