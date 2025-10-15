import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import RelatedProducts from "../component/RelatedProducts";
const Product = () => {
  const { productId } = useParams();
  const { product, addToCart } = useContext(ShopContext);

  const [productData, setProductData] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [size, setSize] = useState('')

  // Fetch product data
  useEffect(() => {
    const data = product.find((item) => item._id === productId);
    if (data) {
      setProductData(data);
      setSelectedImage(data.image[0]);
    }
  }, [productId, product]);

  if (!productData) return <div className="py-20 text-center">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left Thumbnails (Desktop Only) */}
        <div className="hidden lg:flex flex-col gap-4 lg:w-1/12">
          {productData.image.map((img, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(img)}
              className={`border rounded-md overflow-hidden ${
                selectedImage === img ? "border-orange-500" : "border-gray-300"
              }`}
            >
              <img
                src={img}
                alt={productData.name}
                className="w-16 h-16 object-cover sm:w-20 sm:h-20"
              />
            </button>
          ))}
        </div>

        {/* Main Image */}
        <div className="flex-1">
          {/* Mobile Swiper */}
          <div className="lg:hidden">

              {productData.image.map((img, index) => (
                <SwiperSlide key={index}>
                  <img
                    src={img}
                    alt={productData.name}
                    className="w-full h-[350px] sm:h-[450px] object-contain rounded-lg"
                  />
                </SwiperSlide>
              ))}
        
          </div>

          {/* Desktop Main Image */}
          <div className="hidden lg:flex justify-center items-center bg-gray-50 rounded-lg p-4">
            <img
              src={selectedImage}
              alt={productData.name}
              className="max-w-full max-h-[500px] object-contain rounded-lg transition-all duration-300"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="flex-1 flex flex-col gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            {productData.name}
          </h1>
          <p className="text-xl sm:text-2xl font-semibold text-orange-500">
            ${productData.price}
          </p>
          <p className="text-gray-600">{productData.description}</p>

          {/* Sizes */}
          {productData.sizes && (
            <div className="flex items-center gap-2 mt-4">
              <p className="font-medium">Sizes:</p>
              {productData.sizes.map((size) => (
                <span
                  key={size}
                  className="border px-3 py-1 rounded-md text-sm cursor-pointer hover:bg-orange-100"
                >
                  {size}
                </span>
              ))}
            </div>
          )}

          {/* Add to Cart Button */}
          <button onClick={() => addToCart(productData._id, size)} className="mt-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200">
            Add to Cart
          </button>
        </div>
      </div>
      <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
    </div>
  );
};

export default Product;
