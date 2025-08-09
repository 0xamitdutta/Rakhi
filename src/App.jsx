import React from 'react';

// For a single-file setup, we can define custom CSS animations directly in the component.
// This makes the component self-contained.
const customStyles = `
  @keyframes pulse {
    0%, 100% {
      transform: scale(1);
      box-shadow: 0 0 20px rgba(220, 38, 38, 0.4);
    }
    50% {
      transform: scale(1.05);
      box-shadow: 0 0 35px rgba(220, 38, 38, 0.7);
    }
  }

  .animate-rakhi-pulse {
    animation: pulse 2.5s infinite ease-in-out;
  }

  @keyframes shimmer {
    0% { background-position: -500px 0; }
    100% { background-position: 500px 0; }
  }

  .thread-shimmer {
    background: linear-gradient(to right, #ff7e5f, #feb47b, #86A8E7, #ff7e5f, #feb47b);
    background-size: 250% auto;
    animation: shimmer 4s linear infinite;
  }
`;

/**
 * A reusable component that renders the visual Rakhi.
 * It includes the thread, beads, and the central decorative piece.
 */
const Rakhi = () => {
    return (
        <div className="relative flex items-center justify-center my-12 md:my-16">
            {/* The shimmering thread of the Rakhi. Responsive width. */}
            <div className="w-80 sm:w-96 h-2.5 rounded-full thread-shimmer shadow-inner"></div>

            {/* Decorative beads positioned relative to the center. */}
            {/* Using style with calc() for precise responsive positioning. */}
            <div className="absolute w-8 h-8 bg-blue-500 rounded-full border-2 border-white shadow-lg" style={{ left: 'calc(50% - 80px)' }}></div>
            <div className="absolute w-8 h-8 bg-green-500 rounded-full border-2 border-white shadow-lg" style={{ right: 'calc(50% - 80px)' }}></div>
            <div className="absolute w-6 h-6 bg-yellow-400 rounded-full border-2 border-white shadow-lg" style={{ left: 'calc(50% - 110px)' }}></div>
            <div className="absolute w-6 h-6 bg-pink-400 rounded-full border-2 border-white shadow-lg" style={{ right: 'calc(50% - 110px)' }}></div>

            {/* The central, animated piece of the Rakhi. */}
            <div className="absolute w-24 h-24 bg-red-600 rounded-full border-4 border-yellow-400 flex justify-center items-center animate-rakhi-pulse">
                {/* Inner gem-like decoration for more detail. */}
                <div className="w-12 h-12 bg-orange-400 rounded-full border-2 border-white flex justify-center items-center shadow-inner">
                    <div className="w-5 h-5 bg-yellow-200 rounded-full"></div>
                </div>
            </div>
        </div>
    );
};

/**
 * The main App component that lays out the entire page.
 */
const App = () => {
  return (
    <>
      {/* Injecting our custom animation styles into the page */}
      <style>{customStyles}</style>
      
      {/* Main container with a pleasant gradient background */}
      <div className="w-full min-h-screen bg-gradient-to-br from-rose-100 to-teal-100 flex flex-col justify-center items-center p-4 font-serif">
        
        {/* Main Title Section */}
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-purple-800 drop-shadow-lg">
            A Digital Rakhi For You
          </h1>
          <p className="mt-2 text-lg text-pink-600">
            Crafted with love for Raksha Bandhan 2025
          </p>
        </div>
        
        {/* Render the Rakhi component */}
        <Rakhi />
        
        {/* Festive message card at the bottom */}
        <div className="text-center mt-10 md:mt-12 p-6 bg-white/60 rounded-xl shadow-xl backdrop-blur-sm border border-white/50">
          <h2 className="text-3xl font-bold text-red-700">
            Happy Raksha Bandhan!
          </h2>
          <p className="mt-2 text-gray-700 max-w-sm">
            Wishing you a bond of love, protection, and joy that shines as brightly as this rakhi.
          </p>
        </div>
      </div>
    </>
  );
};

export default App;

