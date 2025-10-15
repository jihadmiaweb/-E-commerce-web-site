import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";

const RelatedProducts = ({ category, subCategory }) => {
  const { product } = useContext(ShopContext);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    if (product.length > 0) {
      let filtered = product.filter(
        (item) =>
          item.category === category && item.subCategory === subCategory
      );
      setRelated(filtered.slice(0, 4)); // Show only 4 related products
    }
  }, [product, category, subCategory]);

  return (
    <div className="mt-14">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">
        Related Products
      </h2>

      {related.length === 0 ? (
        <p className="text-gray-500 text-sm">No related products found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {related.map((item) => (
            <ProductItem
              key={item._id}
              id={item._id}
              name={item.name}
              price={item.price}
              image={item.image[0]}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default RelatedProducts;
