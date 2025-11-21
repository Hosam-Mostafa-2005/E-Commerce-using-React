import { useEffect, useState } from "react";
import { useFilter } from "./FilterContext";
import { useLocation } from "react-router-dom"; // Router

// Placeholder for the icon: "X" or "Close Icon"

interface Product {
  category: string;
}

interface FetchResponse {
  products: Product[];
}

// Props
interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const location = useLocation(); // Location
  const isDesktop = () => window.innerWidth >= 768; // Desktop check

  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    keyword,
    setKeyword,
  } = useFilter();

  const [categories, setCategories] = useState<string[]>([]);
  const [keywords] = useState<string[]>([
    "apple",
    "watch",
    "fashion",
    "trend",
    "shoes",
    "shirt",
  ]);

  // Auto-close on route change (Mobile only)
  useEffect(() => {
    // Check product route
    if (location.pathname.startsWith("/product/")) {
      // Only close sidebar on mobile screens
      if (!isDesktop()) {
        setIsOpen(false);
      }
    }
  }, [location.pathname, setIsOpen]); // Dependencies

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data: FetchResponse = await response.json();
        const uniqueCategories = Array.from(
          new Set(data.products.map((product) => product.category))
        );
        setCategories(uniqueCategories);
      } catch (error) {
        console.error("fetch error:", error);
      }
    };
    fetchCategories();
  }, []); // Once

  const handleMinPriceChange = (min: React.ChangeEvent<HTMLInputElement>) => {
    const val = min.target.value;
    setMinPrice(val ? parseFloat(val) : undefined);
  };

  const handleMaxPriceChange = (max: React.ChangeEvent<HTMLInputElement>) => {
    const val = max.target.value;
    setMaxPrice(val ? parseFloat(val) : undefined);
  };

  const handleRadioChangeCategory = (category: string) => {
    setSelectedCategory(category);
  };

  const handleKeywordClick = (word: string) => {
    setKeyword(word);
  };

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setMaxPrice(undefined);
    setMinPrice(undefined);
    setKeyword("");
  };

  return (
    // Sidebar container
    <aside
      className={`
        h-full
        bg-gradient-to-b from-[#f3f6ff] to-[#e8f0fe] 
        border-r border-indigo-200 p-6 shadow-xl flex flex-col
        fixed md:static z-20 transition-all duration-300 ease-in-out
        // Mobile visibility toggle:
        ${isOpen ? "w-72 translate-x-0" : "w-0 -translate-x-full"}
        // Desktop always visible/static:
        md:w-72 md:translate-x-0
        overflow-hidden
      `}
    >
      {/* Close button (Mobile) */}
      <button
        onClick={() => setIsOpen(false)}
        className="absolute top-4 right-4 text-gray-500 hover:text-indigo-600 transition md:hidden"
        aria-label="Close Sidebar"
      >
        <span className="text-xl font-bold">✕</span> {/* Icon */}
      </button>

      {/* Header */}
      <h1 className="text-3xl font-bold text-indigo-700 mb-8 text-center mt-2">
        Hosso Store
      </h1>

      {/* Search */}
      <input
        type="text"
        className="w-full border border-indigo-200 rounded-lg px-4 py-2 mb-5 focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white shadow-sm placeholder-gray-400"
        placeholder="Search Product..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {/* Price Range */}
      <div className="flex gap-3 mb-8">
        <input
          type="number"
          className="border border-indigo-200 rounded-lg px-3 py-2 w-1/2 focus:outline-none focus:ring-1 focus:ring-indigo-300 bg-white shadow-sm placeholder-gray-400"
          placeholder="Min"
          value={minPrice ?? ""}
          onChange={handleMinPriceChange}
        />
        <input
          type="number"
          className="border border-indigo-200 rounded-lg px-3 py-2 w-1/2 focus:outline-none focus:ring-1 focus:ring-indigo-300 bg-white shadow-sm placeholder-gray-400"
          placeholder="Max"
          value={maxPrice ?? ""}
          onChange={handleMaxPriceChange}
        />
      </div>

      {/* Categories */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-indigo-600 mb-3">
          Categories
        </h2>
        <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-indigo-300 scrollbar-track-indigo-100 pr-1">
          {categories.map((category, index) => (
            <label
              key={index}
              className="flex items-center gap-2 cursor-pointer text-indigo-700 hover:text-indigo-900 transition"
            >
              <input
                type="radio"
                name="category"
                value={category}
                className="w-4 h-4 accent-indigo-500"
                onChange={() => handleRadioChangeCategory(category)}
                checked={selectedCategory === category}
              />
              <span className="capitalize">{category}</span>
            </label>
          ))}
        </div>
      </section>

      {/* Keywords */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-indigo-600 mb-3">Keywords</h2>
        <div className="flex flex-wrap gap-2">
          {keywords.map((word, index) => (
            <button
              key={index}
              onClick={() => handleKeywordClick(word)}
              className={`px-3 py-1 rounded-full text-sm border transition 
                ${
                  keyword === word
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-indigo-200 text-indigo-700 hover:bg-indigo-100"
                }`}
            >
              {word}
            </button>
          ))}
        </div>
      </section>

      {/* Reset */}
      <button
        onClick={handleReset}
        className="mt-auto py-2 w-full bg-indigo-700 text-white rounded-lg font-medium transition hover:bg-indigo-800 shadow-md"
      >
        Reset Filters
      </button>
    </aside>
  );
};

export default Sidebar;
