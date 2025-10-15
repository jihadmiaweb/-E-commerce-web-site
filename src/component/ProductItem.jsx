
import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext);

  return (
    <Link to={`/product/${id}`} className="group">
      <div className="bg-white rounded-lg shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
        {/* Product Image */}
        <div className="w-full h-56 overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>

        {/* Product Details */}
        <div className="p-4 flex flex-col gap-2">
          <h3 className="text-gray-800 font-semibold text-lg">{name}</h3>
          <span className="text-orange-500 font-bold">
            {currency} {price.toFixed(2)}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductItem;
