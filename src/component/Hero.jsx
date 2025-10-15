
import React from "react";

const Hero = () => {
  return (
    <section className="flex flex-col sm:flex-row items-center justify-between px-6 sm:px-12 py-10 bg-gradient-to-r from-orange-50 to-white">
      {/* Left Side */}
      <div className="w-full sm:w-1/2 flex flex-col items-start gap-5 text-[#414141]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-[2px] bg-[#414141]" />
          <p className="tracking-widest text-sm font-semibold">
            OUR BESTSELLERS
          </p>
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold leading-tight text-gray-800">
          Discover the <span className="text-orange-600">Latest Arrivals</span>
        </h1>

        <p className="text-gray-600 max-w-md">
          Explore our newest collection of trendy and comfortable fashion items,
          designed to make you stand out every day.
        </p>

        <button className="flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-full hover:bg-orange-600 transition font-medium">
          SHOP NOW
          <span className="w-8 h-[2px] bg-white" />
        </button>
      </div>

      {/* Right Side Image */}
      <div className="w-full sm:w-1/2 flex justify-center mt-8 sm:mt-0">
        <img
          src="/hero.png"
          alt="Hero"
          className="w-[90%] sm:w-[80%] max-w-[500px] object-contain drop-shadow-md"
        />
      </div>
    </section>
  );
};

export default Hero;

