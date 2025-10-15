
import React, { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { IoFilter } from "react-icons/io5";
import ProductItem from "../component/ProductItem";

const Collection = () => {
  const { product, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);

  // Filters
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [selectedSubCategory, setSelectedSubCategory] = useState([]);

  // Sort State
  const [sortOption, setSortOption] = useState("default");

  const categories = ["Men", "Women", "Kids"];
  const subCategories = ["Shirts", "Pants", "Shoes", "Accessories"];

  // Filter handlers
  const handleCategoryChange = (category) => {
    setSelectedCategory((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  };

  const handleSubCategoryChange = (sub) => {
    setSelectedSubCategory((prev) =>
      prev.includes(sub)
        ? prev.filter((item) => item !== sub)
        : [...prev, sub]
    );
  };

  // Filtering Logic
  const filteredProducts = product.filter((item) => {
    const matchCategory =
      selectedCategory.length === 0 || selectedCategory.includes(item.category);
    const matchSubCategory =
      selectedSubCategory.length === 0 ||
      selectedSubCategory.includes(item.subCategory);
    const matchSearch =
      !showSearch ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSubCategory && matchSearch;
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === "lowToHigh") return a.price - b.price;
    if (sortOption === "highToLow") return b.price - a.price;
    if (sortOption === "newest") return b.id - a.id;
    return 0;
  });

  return (
    <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 pt-10 border-t min-h-screen">
      {/* Filter Section */}
      <div className="min-w-60 px-4">
        <div className="flex justify-between items-center sm:block">
          <p className="font-semibold text-lg text-gray-800">FILTERS</p>
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="sm:hidden text-orange-600 flex items-center gap-1"
          >
            <IoFilter size={18} /> {showFilter ? "Hide" : "Show"}
          </button>
        </div>

        <div className={`${showFilter ? "block" : "hidden"} sm:block mt-4`}>
          {/* Category Filter */}
          <div className="mb-6">
            <p className="font-medium mb-2 text-gray-700">CATEGORY</p>
            {categories.map((cat) => (
              <label key={cat} className="flex items-center gap-2 mb-1 text-sm">
                <input
                  type="checkbox"
                  value={cat}
                  checked={selectedCategory.includes(cat)}
                  onChange={() => handleCategoryChange(cat)}
                />
                {cat}
              </label>
            ))}
          </div>

          {/* Subcategory Filter */}
          <div>
            <p className="font-medium mb-2 text-gray-700">SUB CATEGORY</p>
            {subCategories.map((sub) => (
              <label key={sub} className="flex items-center gap-2 mb-1 text-sm">
                <input
                  type="checkbox"
                  value={sub}
                  checked={selectedSubCategory.includes(sub)}
                  onChange={() => handleSubCategoryChange(sub)}
                />
                {sub}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="flex-1 px-4">
        {/* Sorting Dropdown */}
        <div className="flex justify-between items-center mb-6">
          <p className="font-semibold text-gray-700">
            {sortedProducts.length} Products found
          </p>
          <select
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="default">Sort by: Default</option>
            <option value="lowToHigh">Price: Low → High</option>
            <option value="highToLow">Price: High → Low</option>
            <option value="newest">Newest First</option>
          </select>
        </div>

        {/* Product Grid */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {sortedProducts.map((item, index) => (
              <ProductItem
                key={index}
                id={item._id}
                name={item.name}
                image={item.image[0]}
                price={item.price}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-20">
            No products found matching your filters.
          </p>
        )}
      </div>
    </div>
  );
};

export default Collection;



