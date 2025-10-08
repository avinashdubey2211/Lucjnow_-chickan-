import React from "react";
import { FaInstagram, FaFacebook } from "react-icons/fa";


const Contact = () => {
  return (
    <>
      <div className="w-full min-h-screen bg-white">
        {/* Breadcrumb */}
        <div className="text-center text-xs sm:text-sm md:text-base text-gray-600 py-2">
          Home › Contact
        </div>

        {/* Page Title */}
        <div className="w-full h-16 flex items-center justify-center bg-[#fef9f3] text-xl sm:text-2xl md:text-3xl font-semibold text-black">
          Contact
        </div>

        {/* Reach Us */}
        <div className="px-4 sm:px-10 mt-6">
          <p className="text-black font-bold text-lg sm:text-xl">Reach Us</p>
          <p className="py-4 sm:py-6 text-gray-600 text-sm sm:text-base md:text-lg leading-7">
            WhatsApp Us at:{" "}
            <span className="text-black font-semibold cursor-default select-none">
              http://wa.me/+919918241824
            </span>
          </p>
          <p className="text-sm sm:text-base text-black py-2">
            Our team will get back to you as soon as possible.
          </p>
        </div>

        {/* Contact Form Title */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#17595f] text-center mt-10 px-4">
          Contact us
        </h2>

        {/* Contact Form */}
        <div className="w-full max-w-5xl mx-auto p-6 bg-white shadow-md rounded-md mt-6">
          <h2 className="text-2xl font-semibold text-center mb-6">Contact Us</h2>

          {/* Name & Email */}
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1 flex flex-col">
              <label htmlFor="name" className="mb-2 font-semibold text-gray-700">
                Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Enter your name"
                className="border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
              />
            </div>
            <div className="flex-1 flex flex-col">
              <label htmlFor="email" className="mb-2 font-semibold text-gray-700">
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                className="border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
              />
            </div>
          </div>

          {/* Message */}
          <div className="flex flex-col mb-4">
            <label htmlFor="message" className="mb-2 font-semibold text-gray-700">
              Message
            </label>
            <textarea
              id="message"
              placeholder="Write your message..."
              rows={6}
              className="border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none w-full"
            />
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-blue-700 transition">
              Send Message
            </button>
          </div>
        </div>

        {/* Footer Note */}
        <p className="text-sm text-center text-black mt-6 px-4 sm:px-10">
          This site is protected by hCaptcha and the hCaptcha Privacy Policy and Terms of Service apply.
        </p>
      </div>

       <footer className="bg-[#17595f] text-gray-700 py-10 px-6 md:px-16">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* Column 1 - Logo & Social Icons */}
                <div className="flex flex-col items-start md:items-center">
                  {/* Logo */}
                  <img
                    src="https://lucknowichikan.com/cdn/shop/files/image_1.png?v=1718821398&width=540"
                    alt="Logo"
                    className="w-36 md:w-40 mb-4 object-contain"
                  />
      
                  {/* Social Icons */}
                  <div className="flex gap-4 text-2xl md:text-3xl">
                    <a
                      href="#"
                      className="flex items-center justify-center w-10 h-10 bg-white text-[#17595f] rounded-full hover:bg-[#17595f] hover:text-white transition"
                    >
                      <FaInstagram />
                    </a>
                    <a
                      href="#"
                      className="flex items-center justify-center w-10 h-10 bg-white text-[#17595f] rounded-full hover:bg-[#17595f] hover:text-white transition"
                    >
                      <FaFacebook />
                    </a>
                  </div>
                </div>
      
                {/* Column 2 - Links */}
                <div className="flex flex-col space-y-2 text-sm">
                  <h3 className="text-base text-white font-semibold mb-2">Quick Links</h3>
                  <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
                    {[
                      "About Us",
                      "Contact Us",
                      "News",
                      "FAQs",
                      "Our Story",
                      "Size Chart",
                      "Privacy Policy",
                      "Terms & Conditions",
                      "Shipping Policy",
                      "Refund & Return Policy",
                    ].map((item, i) => (
                      <a key={i} href="#" className="text-white transition hover:underline">
                        {item}
                      </a>
                    ))}
                  </div>
                </div>
      
                {/* Column 3 - Newsletter */}
                <div className="text-sm flex flex-col">
                  <h3 className="text-base text-white font-semibold mb-2">Newsletter</h3>
                  <p className="mb-4 text-white">
                    Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 w-full">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full sm:flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none text-black"
                    />
                    <button className="px-4 py-2 bg-white text-[#17595f] text-sm rounded-md hover:bg-[#13494d] hover:text-white transition w-full sm:w-auto">
                      Sign Up
                    </button>
                  </div>
                </div>
              </div>
            </footer>
      
            <div className="flex flex-col sm:flex-row items-center justify-between bg-white px-6 md:px-16 py-4 gap-4 sm:gap-0">
              {/* Left side - Copyright */}
              <p className="text-xs text-gray-500 text-center sm:text-left">
                © 2025 Lucknowi Chikan. Powered by Shopify
              </p>
      
              {/* Right side - Logos */}
              <div className="flex justify-center sm:justify-end gap-2">
                <img
                  src="https://lucknowichikan.com/cdn/shop/files/image_13.png?v=1718824847"
                  alt="Payment Logo"
                  className="h-10 object-contain"
                />
              </div>
            </div>
    </>
  );
};

export default Contact;
