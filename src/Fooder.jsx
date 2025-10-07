
// import React from "react";
// import { FaInstagram, FaFacebook } from "react-icons/fa";

// const Footer = () => {
//   return (
//     <>
//     <footer className="bg-[#17595f] text-gray-700 py-10 px-6 md:px-16">
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//         {/* Column 1 - Logo & Social Icons */}
//      <div className="flex flex-col items-start md:items-center">
//   {/* Logo */}
//   <img
//     src="https://lucknowichikan.com/cdn/shop/files/image_1.png?v=1718821398&width=540"
//     alt="Logo"
//     className="w-36 md:w-40 mb-4 object-contain"
//   />

//   {/* Social Icons */}
//   <div className="flex gap-4  text-2xl md:text-3xl">
//     <a
//       href="#"
//       className="flex items-center justify-center w-10 h-10 bg-white text-[#17595f] rounded-full hover:bg-[#17595f] hover:text-white transition"
//     >
//       <FaInstagram />
//     </a>
//     <a
//       href="#"
//       className="flex items-center justify-center w-10 h-10 bg-white text-[#17595f] rounded-full hover:bg-[#17595f] hover:text-white transition"
//     >
//       <FaFacebook />
//     </a>
//   </div>
// </div>

//         {/* Column 2 - Links */}
//         <div className="flex flex-col space-y-2 text-sm">
//           <h3 className="text-base  text-white font-semibold mb-2">Quick Links</h3>
//           {[
//             "About Us",
//             "Contact Us",
//             "News",
//             "FAQs",
//             "Our Story",
//             "Size Chart",
//             "Privacy Policy",
//             "Terms & Conditions",
//             "Shipping Policy",
//             "Refund & Return Policy",
//           ].map((item, i) => (
//             <a key={i} href="#" className=" text-white transition">
//               {item}
//             </a>
//           ))}
//         </div>

//         {/* Column 3 - Newsletter */}
//         <div className="text-sm">
//           <h3 className="text-base text-white font-semibold mb-2">Newsletter</h3>
//           <p className="mb-4 text-white">
//             Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
//           </p>
//         <div className="flex flex-col gap-3 w-full">
//   <input
//     type="email"
//     placeholder="Enter your email"
//     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none text-white"
//   />
//   <button className="px-3 py-2 bg-white text-[#17595f] text-sm rounded-md hover:bg-[#13494d] hover:text-white transition text-left w-24">
//     Sign Up
//   </button>
// </div>


//         </div>
//       </div>
   

   
     
//     </footer>

//     <div className="flex items-center justify-between bg-white h-full">
//   {/* Left side - Copyright */}
//   <p className="text-xs text-gray-500">
//     © 2025 Lucknowi Chikan. Powered by Shopify
//   </p>

//   {/* Right side - Logos */}
// <div className="flex gap-2 py-4">
// <img src="https://lucknowichikan.com/cdn/shop/files/image_13.png?v=1718824847" alt="" className=" w-full h-10 object-contain" />
// </div>

// </div>

//     </>
//   );
// };

// export default Footer;
import React from "react";
import { FaInstagram, FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <>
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

export default Footer;
