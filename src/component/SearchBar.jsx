import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { motion, AnimatePresence } from "framer-motion";

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);

  return (
    <AnimatePresence>
      {showSearch && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute top-[60px] left-0 w-full bg-white shadow-md border-t border-gray-200 z-40"
        >
          <div className="max-w-2xl mx-auto flex items-center gap-2 px-4 py-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
              />
            </svg>

            <input
              type="text"
              placeholder="Search for products..."
              className="flex-1 outline-none text-gray-700 bg-transparent text-sm sm:text-base"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button onClick={() => setShowSearch()} className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded-lg">
              Search
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchBar;
