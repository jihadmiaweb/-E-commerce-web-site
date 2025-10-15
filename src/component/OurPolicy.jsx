
import React from "react";
import { RefreshCcw, Truck, ShieldCheck } from "lucide-react"; // install: npm install lucide-react

const OurPolicy = () => {
  const policies = [
    {
      icon: <RefreshCcw size={32} className="text-orange-500" />,
      title: "Easy Exchange Policy",
      desc: "Enjoy a smooth and worry-free exchange process for any order.",
    },
    {
      icon: <Truck size={32} className="text-orange-500" />,
      title: "Fast & Secure Delivery",
      desc: "Your items reach you safely and quickly through our trusted partners.",
    },
    {
      icon: <ShieldCheck size={32} className="text-orange-500" />,
      title: "Premium Quality Assurance",
      desc: "Every product is tested and verified to ensure the best quality.",
    },
  ];

  return (
    <section className="my-20 px-6 sm:px-12 text-center">
      {/* Section Header */}
      <div className="mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
          Our <span className="text-orange-600">Promise</span>
        </h2>
        <p className="text-gray-600 text-sm sm:text-base mt-2">
          We believe in trust, transparency, and top-notch service for our
          valued customers.
        </p>
        <div className="w-20 h-[3px] bg-orange-500 mx-auto mt-3 rounded-full"></div>
      </div>

      {/* Policy Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {policies.map((policy, index) => (
          <div
            key={index}
            className="flex flex-col items-center p-8 bg-white rounded-xl shadow-md hover:shadow-xl transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="bg-orange-100 p-4 rounded-full mb-4">
              {policy.icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {policy.title}
            </h3>
            <p className="text-sm text-gray-600 max-w-xs">{policy.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurPolicy;
