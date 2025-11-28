import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- MOCK DATA (Updated with "Real" Image URLs) ---
const mockFrames = [
  {
    id: 'f1',
    name: 'Gentle Monster',
    materials: 'Acetate / Titanium / Limited Edition',
    price: 1890,
    color: 'Black',
    size: 'M',
    style: 'Square',
    imageUrl: 'https://i.pinimg.com/1200x/3f/ae/bc/3faebc95535a78763cac6fb34e43ee3f.jpg',
  },
  {
    id: 'f2',
    name: 'Frames Cubitet',
    materials: 'Acetate / Titanium / Limited Edition',
    price: 1559,
    color: 'Clear',
    size: 'L',
    style: 'Round',
    imageUrl: 'https://i.pinimg.com/1200x/f8/81/3a/f8813a8c8314fe2bdce4e3740c0ec505.jpg',
  },
  {
    id: 'f3',
    name: 'Frames Duriol',
    materials: 'Acetate / Titanium / Limited Edition',
    price: 1590,
    color: 'Grey',
    size: 'M',
    style: 'Pilot',
    imageUrl: 'https://i.pinimg.com/1200x/3a/d0/dc/3ad0dcf4d13aff463aa2bc6e149ec018.jpg',
  },
  {
    id: 'f4',
    name: 'Frames Avey',
    materials: 'Acetate / Titanium / Limited Edition',
    price: 3490,
    color: 'Clear',
    size: 'S',
    style: 'Round',
    imageUrl: 'https://i.pinimg.com/1200x/79/d4/ae/79d4ae2c84440fa51edd6ad5197ae0eb.jpg',
  },
  {
    id: 'f5',
    name: 'Frames Ratwed',
    materials: 'Acetate / Titanium / Limited Edition',
    price: 111111, // High price for luxury feel
    color: 'Black',
    size: 'L',
    style: 'Square',
    imageUrl: 'https://i.pinimg.com/1200x/d9/9b/d6/d99bd6ae47a4a8e719179c04dffbe9ea.jpg',
  },
  {
    id: 'f6',
    name: 'Frames Akoni',
    materials: 'Acetate / Titanium / Limited Edition',
    price: 111111, // High price for luxury feel
    color: 'Black',
    size: 'M',
    style: 'Pilot',
    imageUrl: 'https://i.pinimg.com/1200x/19/4c/f7/194cf76f477b1c968abc92425cec791c.jpg',
  },
  {
    id: 'f7',
    name: 'Gentle Monster',
    materials: 'Acetate / Titanium / Limited Edition',
    price: 1890,
    color: 'Black',
    size: 'M',
    style: 'Square',
    imageUrl: 'https://i.pinimg.com/1200x/3f/ae/bc/3faebc95535a78763cac6fb34e43ee3f.jpg',
  },
  {
    id: 'f8',
    name: 'Frames Cubitet',
    materials: 'Acetate / Titanium / Limited Edition',
    price: 1559,
    color: 'Clear',
    size: 'L',
    style: 'Round',
    imageUrl: 'https://i.pinimg.com/1200x/f8/81/3a/f8813a8c8314fe2bdce4e3740c0ec505.jpg',
  },
  {
    id: 'f9',
    name: 'Frames Duriol',
    materials: 'Acetate / Titanium / Limited Edition',
    price: 1590,
    color: 'Grey',
    size: 'M',
    style: 'Pilot',
    imageUrl: 'https://i.pinimg.com/1200x/3a/d0/dc/3ad0dcf4d13aff463aa2bc6e149ec018.jpg',
  },
  {
    id: 'f10',
    name: 'Frames Avey',
    materials: 'Acetate / Titanium / Limited Edition',
    price: 3490,
    color: 'Clear',
    size: 'S',
    style: 'Round',
    imageUrl: 'https://i.pinimg.com/1200x/79/d4/ae/79d4ae2c84440fa51edd6ad5197ae0eb.jpg',
  },
  {
    id: 'f11',
    name: 'Frames Ratwed',
    materials: 'Acetate / Titanium / Limited Edition',
    price: 111111, // High price for luxury feel
    color: 'Black',
    size: 'L',
    style: 'Square',
    imageUrl: 'https://i.pinimg.com/1200x/d9/9b/d6/d99bd6ae47a4a8e719179c04dffbe9ea.jpg',
  },
  {
    id: 'f12',
    name: 'Frames Akoni',
    materials: 'Acetate / Titanium / Limited Edition',
    price: 111111, // High price for luxury feel
    color: 'Black',
    size: 'M',
    style: 'Pilot',
    imageUrl: 'https://i.pinimg.com/1200x/19/4c/f7/194cf76f477b1c968abc92425cec791c.jpg',
  }
];

// Reusable Filter Button Component
const FilterButton = ({ label, isActive, onClick }) => (
  <motion.button
    type="button"
    onClick={onClick}
    className={`
      px-4 py-2 text-sm md:text-base font-medium transition-colors duration-300
      rounded-full tracking-wider
      ${isActive
        ? 'bg-gray-700 text-white shadow-lg shadow-gray-900/50 border border-gray-600'
        : 'bg-transparent text-gray-400 hover:text-white hover:bg-gray-800 border border-gray-800'
      }
    `}
    whileHover={{ scale: 1.05, boxShadow: isActive ? "0 10px 15px -3px rgba(0, 0, 0, 0.5), 0 4px 6px -4px rgba(0, 0, 0, 0.5)" : "0 5px 10px -2px rgba(0, 0, 0, 0.4)" }}
    whileTap={{ scale: 0.95 }}
  >
    {label}
  </motion.button>
);

/**
 * UPDATED Frame Card Component: Now uses the product image as the full background.
 */
const FrameCard = ({ frame, index, onOpenModal }) => {
  return (
    <motion.div
      // Card container is now the display space for the background image
      className="relative h-[450px] bg-cover bg-center rounded-2xl overflow-hidden border border-gray-800/80 group cursor-pointer transition-all duration-500 shadow-2xl shadow-black/70"
      style={{ 
        backgroundImage: `url(${frame.imageUrl})`,
        // Ensures image fits elegantly within the card boundaries
        backgroundSize: '120%', 
        backgroundPosition: 'center 40%' 
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
      
      // MODERN HOVER EFFECT: Lift, brighter shadow, and slight scale on the container
      whileHover={{
        scale: 1.03, 
        boxShadow: "0 40px 80px -15px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.15)",
        y: -5,
        transition: { duration: 0.4, type: 'spring', stiffness: 150 }
      }}
    >
      {/* Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/70 transition-all duration-500"></div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 z-10">
        <h3 className="text-3xl font-light text-white mb-2 tracking-widest">{frame.name}</h3>
        <p className="text-gray-300 text-sm mb-6 font-extralight">{frame.materials}</p>

        {/* Price and Button */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-700/50">
          <p className="text-2xl font-medium text-white tracking-widest">${frame.price.toLocaleString()}</p>
          <motion.button
            className="px-6 py-2 bg-white text-[#1A1A1A] font-bold rounded-full tracking-wider shadow-lg shadow-black/50 transition-colors duration-300"
            onClick={() => onOpenModal(frame)}
            whileHover={{ scale: 1.05, backgroundColor: '#e5e7eb', boxShadow: "0 8px 15px rgba(255, 255, 255, 0.2)" }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          >
            View Details
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

/**
 * UPDATED Infinite Horizontal Scroll Slider Component: Modern, faster, and grayscale.
 */
const InfiniteScrollSlider = ({ frames }) => {
  // Duplicate frames to ensure seamless looping without visual break
  const sliderContent = [...frames, ...frames];
  
  // Custom CSS for the infinite scroll animation (faster: 30s)
  const sliderStyle = `
    @keyframes infinite-scroll {
      from { transform: translateX(0); }
      to { transform: translateX(-50%); } /* Half of the content width */
    }
  `;

  return (
    <motion.div 
      className="w-full overflow-hidden py-6 md:py-10 border-y border-gray-800/50 bg-[#0E0E0E] shadow-inner shadow-black/50"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8 }}
    >
      <style>{sliderStyle}</style>
      <div 
        className="flex slider-content"
        // Apply the CSS animation here (faster: 30s)
        style={{ animation: 'infinite-scroll 30s linear infinite', width: `${sliderContent.length * 300}px` }} 
      >
        {sliderContent.map((frame, index) => (
          // Increased size to 300px width
          <div key={index} className="flex-shrink-0 w-[300px] h-[150px] flex items-center justify-center p-4">
            <img 
              src={frame.imageUrl} 
              alt={frame.name} 
              // Grayscale and low opacity for professional, subtle movement
              className="w-full h-full object-contain grayscale opacity-30 hover:opacity-100 transition-opacity duration-500" 
              loading="lazy"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/300x150/0E0E0E/333333?text=Frame'; }}
            />
          </div>
        ))}
      </div>
    </motion.div>
  );
};

/**
 * NEW Product Details Modal Component with Framer Motion
 */
const ProductDetailsModal = ({ frame, onClose }) => {
  const backdrop = {
    visible: { opacity: 1 },
    hidden: { opacity: 0 },
  };

  const modal = {
    hidden: {
      y: "-100vh",
      opacity: 0,
      scale: 0.5
    },
    visible: {
      y: "0",
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    },
    exit: {
      y: "100vh",
      opacity: 0,
      transition: { duration: 0.3 }
    }
  };

  if (!frame) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
      variants={backdrop}
      initial="hidden"
      animate="visible"
      exit="exit"
      onClick={onClose} // Close on backdrop click
    >
      <motion.div
        className="bg-[#1A1A1A] text-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl shadow-black/90 border border-gray-700/50"
        variants={modal}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking modal content
      >
        <div className="flex flex-col md:flex-row">
          
          {/* Left: Image Showcase */}
          <div className="relative md:w-1/2 h-80 md:h-auto rounded-t-xl md:rounded-l-xl md:rounded-tr-none overflow-hidden">
            <img 
              src={frame.imageUrl} 
              alt={frame.name} 
              className="w-full h-full object-cover p-10 md:p-16"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x600/1A1A1A/F5F5F5?text=Frame+Detail'; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] to-transparent pointer-events-none"></div>
          </div>

          {/* Right: Details */}
          <div className="md:w-1/2 p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-4xl font-extrabold mb-2 tracking-wide">{frame.name}</h2>
              <p className="text-2xl font-light text-gray-300 mb-6">{frame.materials}</p>
              
              <div className="space-y-4 border-t border-b border-gray-700/50 py-6 mb-8">
                <div className="flex justify-between items-center text-lg">
                  <span className="text-gray-400">Price:</span>
                  <span className="text-white font-semibold">${frame.price.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-lg">
                  <span className="text-gray-400">Color:</span>
                  <span className="text-white font-semibold">{frame.color}</span>
                </div>
                <div className="flex justify-between items-center text-lg">
                  <span className="text-gray-400">Size:</span>
                  <span className="text-white font-semibold">{frame.size}</span>
                </div>
                <div className="flex justify-between items-center text-lg">
                  <span className="text-gray-400">Style:</span>
                  <span className="text-white font-semibold">{frame.style}</span>
                </div>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed">
                Introducing the pinnacle of craftsmanship. This frame, part of our Limited Edition collection, combines the lightweight durability of titanium with classic Italian acetate. Perfect for the discerning individual who demands both style and substance.
              </p>
            </div>
            
            <div className="mt-8 flex justify-end gap-4">
              <button
                className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-full transition-colors duration-200"
                onClick={onClose}
              >
                Close
              </button>
              <button
                className="px-8 py-3 bg-white hover:bg-gray-200 text-[#1A1A1A] font-bold rounded-full transition-colors duration-200"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};


// Main Page Component
const FramesPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedFrame, setSelectedFrame] = useState(null); // State for modal content
  const [isModalOpen, setIsModalOpen] = useState(false); // State for modal visibility

  const filterOptions = [
    { type: 'Sizes', labels: ['S', 'M', 'L'] },
    { type: 'Colors', labels: ['Black', 'Clear', 'Grey'] },
    { type: 'Style Categories', labels: ['Square', 'Round', 'Pilot'] },
  ];
  const allFilterLabels = filterOptions.flatMap(group => group.labels);
  
  const heroBackgroundUrl = '/ved3.mp4'; 

  const handleVideoLoad = () => {
    console.log(`Video loaded successfully from source: ${heroBackgroundUrl}`);
  };

  const handleVideoError = (e) => {
    console.error("Video loading error. Check the file path and placement in the /public/assets folder.");
    console.error("Error code:", e.target.error.code);
    console.error("Error message:", e.target.error.message);
  };

  const openModal = (frame) => {
    setSelectedFrame(frame);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    // Delay clearing the selected frame until exit animation is complete (optional for cleanup)
    setTimeout(() => setSelectedFrame(null), 400); 
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] font-sans">
      
      {/* 1. HERO SECTION */}
      <motion.section
        className="relative h-[60vh] md:h-[90vh] w-full flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Background Video Loop */}
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1.0 }}
          transition={{ duration: 4, ease: "easeOut" }}
        >
          <video
            key={heroBackgroundUrl}
            src={heroBackgroundUrl}
            className="w-full h-full object-cover " 
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onLoadedData={handleVideoLoad}
            onError={handleVideoError}
          >
            Your browser does not support the video tag.
          </video>
        </motion.div>

        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 z-10 "></div>

        {/* Content */}
        <div className="relative z-20 text-center px-4">
          <motion.h1
            className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight text-white mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Explore All Frames
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-gray-300 font-light mb-10 tracking-wider"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Crafted with precision. Designed for expression.
          </motion.p>

          <motion.button
            className="px-10 py-3 text-lg font-semibold bg-white text-[#0A0A0A] rounded-full tracking-wider shadow-2xl shadow-black/80 transition-colors duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255, 255, 255, 0.2)" }}
            whileTap={{ scale: 0.95 }}
          >
            Filter Frames
          </motion.button>
        </div>
      </motion.section>

      {/* 1.5 INFINITE SCROLL SLIDER DIVIDER */}
      <InfiniteScrollSlider frames={mockFrames} />


      {/* 2. FRAMES GRID SECTION */}
      <motion.section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16"
      >
        {/* Section Title */}
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-white mb-8 md:mb-12 tracking-tight pt-10"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          Signature Collection
        </motion.h2>

        {/* Filters Row */}
        <motion.div
          className="flex flex-wrap gap-2 md:gap-4 mb-10 md:mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <FilterButton
            label="All"
            isActive={activeFilter === 'All'}
            onClick={() => setActiveFilter('All')}
          />
          {allFilterLabels.map((label) => (
            <FilterButton
              key={label}
              label={label}
              isActive={activeFilter === label}
              onClick={() => setActiveFilter(label)}
            />
          ))}
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
          {mockFrames.map((frame, index) => (
            // Passing the openModal handler to the FrameCard
            <FrameCard key={frame.id} frame={frame} index={index} onOpenModal={openModal} />
          ))}
        </div>
      </motion.section>

      {/* Optional Footer/Padding for Aesthetics */}
      <div className="h-20"></div>

      {/* PRODUCT DETAILS MODAL */}
      <AnimatePresence>
        {isModalOpen && selectedFrame && (
          <ProductDetailsModal frame={selectedFrame} onClose={closeModal} />
        )}
      </AnimatePresence>

    </div>
  );
};

// Export the main component
export default FramesPage;