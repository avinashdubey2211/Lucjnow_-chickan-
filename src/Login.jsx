// import React from 'react'
// import { FaInstagram, FaFacebook } from "react-icons/fa";

// const Login = () => {
//   return (
//  <>
//     <div className="w-full min-h-screen bg-white">

           
//         <div className=" py-10 mt-10 px-4">
//             <h2 className='w-full h-16  flex items-center justify-center bg-[#fef9f3] text-xl sm:text-2xl md:text-3xl font-semibold text-black'>
//                         Login

//             </h2>
//         </div>


//         <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
//       <div className="w-full max-w-5xl   rounded-lg shadow-md p-8">
//         {/* <h2 className="text-2xl font-semibold text-center mb-6">Sign In</h2> */}

//         {/* Email */}
//         <div className="mb-4">
//           <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
//             Email
//           </label>
//           <input
//             type="email"
//             id="email"
//             placeholder="Enter your email"
//             className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>

//         {/* Password */}
//         <div className="mb-4">
//           <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
//             Password
//           </label>
//           <input
//             type="password"
//             id="password"
//             placeholder="Enter your password"
//             className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           <div className="text-right mt-1">
//             <a href="#" className="text-sm text-blue-500 hover:underline">
//               Forgot Password?
//             </a>
//           </div>
//         </div>

//         {/* Sign In Button */}
//         <button className="mx-auto block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition mb-4">
//   Sign In
// </button>


//         {/* Create Account */}
//         <div className="text-center text-sm">
//           Don't have an account?{" "}
//           <a href="#" className="text-blue-500 hover:underline">
//             Create Account
//           </a>
//         </div>
//       </div>
//     </div>
//     </div>
//  </>
//   )
// }

// export default Login

import React from 'react';
 import { FaInstagram, FaFacebook } from "react-icons/fa";


const Login = () => {
  return (
    <>
    <div className="w-full min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="py-10 px-4">
        <h2 className="w-full h-16 flex items-center justify-center bg-[#fef9f3] text-xl sm:text-2xl md:text-3xl font-semibold text-black">
          Login
        </h2>
      </div>

      {/* Form Section */}
      <div className="flex justify-center items-center flex-1 px-4">
        <div className="w-full  max-w-5xl sm:max-w-lg md:max-w-5xl bg-white rounded-lg shadow-md p-6 sm:p-8 md:p-10">
          {/* Email */}
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-sm sm:text-base md:text-lg font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded px-3 py-2 sm:py-3 md:py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label
              htmlFor="password"
              className="block text-sm sm:text-base md:text-lg font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded px-3 py-2 sm:py-3 md:py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
            />
            <div className="text-right mt-1">
              <a href="#" className="text-sm sm:text-base text-blue-500 hover:underline">
                Forgot Password?
              </a>
            </div>
          </div>

          {/* Sign In Button */}
          <button className="mx-auto block bg-blue-600 text-white px-6 py-1 sm:py-3 rounded hover:bg-blue-700 transition mb-4 text-sm sm:text-base md:text-lg">
            Sign In
          </button>

          {/* Create Account */}
          <div className="text-center text-sm sm:text-base md:text-base">
            Don't have an account?{" "}
            <a href="#" className="text-blue-500 hover:underline">
              Create Account
            </a>
          </div>
        </div>
      </div>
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

export default Login;
