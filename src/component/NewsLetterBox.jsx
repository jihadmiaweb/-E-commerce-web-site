
import React, { useState } from "react";

const NewsLetterBox = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(null);
  const [status, setStatus] = useState(""); 

  const handleSubscribe = (e) => {
    e.preventDefault();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      setStatus("error");
      setMessage("Please enter your email.");
    } else if (!emailPattern.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
    } else {
      setStatus("success");
      setMessage("🎉 You have successfully subscribed!");
      setEmail("");
    }
  };

  return (
    <section className="my-20 px-6 sm:px-12 text-center">
      {/* Header */}
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
        Subscribe to our <span className="text-orange-600">Newsletter</span>
      </h2>
      <p className="text-gray-600 mt-3 max-w-md mx-auto text-sm sm:text-base">
        Get exclusive updates, special offers, and the latest news delivered
        straight to your inbox.
      </p>

      {/* Email Input */}
      <form
        onSubmit={handleSubscribe}
        className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-3 max-w-lg mx-auto"
      >
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full sm:w-auto flex-1 px-5 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
        />
        <button
          type="submit"
          className="bg-orange-600 text-white px-8 py-3 rounded-full font-medium hover:bg-orange-700 transition"
        >
          Subscribe
        </button>
      </form>

      {/* Message Section */}
      {message && (
        <p
          className={`mt-4 text-sm sm:text-base font-medium ${
            status === "success" ? "text-green-600" : "text-red-500"
          }`}
        >
          {message}
        </p>
      )}
    </section>
  );
};

export default NewsLetterBox;


