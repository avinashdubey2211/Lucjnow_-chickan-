// import React from "react";
// import { FaExchangeAlt, FaGlobe, FaHandHoldingHeart } from "react-icons/fa";

// const Hearder = () => {
//   return (
//     <div className="w-full bg-[#52a09e] text-white text-xs sm:text-sm py-6 px-4 flex justify-center gap-6 sm:gap-12">
//       {/* Easy Exchanges */}
//       <div className="flex items-center gap-2">
//         {/* <FaExchangeAlt className="text-red-600 text-3xl" /> */}
//           <img src="https://lucknowichikan.com/cdn/shop/files/1_50x_f61732c8-8a03-44c5-b7d9-5a9e33d74007_150x.webp?v=1703149050" 
//         className=" h-10" />
//         <span>EASY EXCHANGES</span>
//       </div>

//       {/* Worldwide Shipping */}
//       <div className="flex items-center gap-2">
//         {/* <FaGlobe className="text-red-600 text-3xl" /> */}
//         <img src="https://lucknowichikan.com/cdn/shop/files/3_50x_7638a1ad-e790-4205-bcda-df5c8bfc95a4_150x.webp?v=1703149107" 
//         className=" h-10" />
//         <span>WORLDWIDE SHIPPING</span>
//       </div>

//       {/* Handmade */}
//       <div className="flex items-center gap-2">
//         {/* <FaHandHoldingHeart className="text-red-600 text-3xl" /> */}
//           <img src="https://lucknowichikan.com/cdn/shop/files/2_50x_3b0030e0-dabf-4fd3-ab1e-0a381ffc300a_150x.webp?v=1703149519" 
//         className=" h-10" />
//         <span>100% HANDMADE</span>
//       </div>
//     </div>
//   );
// };

// export default Hearder;


import React from "react";

const Header = () => {
  return (
    <div className="w-full bg-[#52a09e] text-white text-xs sm:text-sm py-4 sm:py-6 px-4 flex flex-col sm:flex-row sm:justify-center sm:gap-12 gap-4 items-center">
      {/* Easy Exchanges */}
      <div className="flex items-center gap-2" data-aos="fade-up">
        <img
          src="https://lucknowichikan.com/cdn/shop/files/1_50x_f61732c8-8a03-44c5-b7d9-5a9e33d74007_150x.webp?v=1703149050"
          className="h-10 w-auto"
          alt="Easy Exchanges"
        />
        <span className="font-semibold">EASY EXCHANGES</span>
      </div>

      {/* Worldwide Shipping */}
      <div className="flex items-center gap-2" data-aos="fade-up" data-aos-delay="100">
        <img
          src="https://lucknowichikan.com/cdn/shop/files/3_50x_7638a1ad-e790-4205-bcda-df5c8bfc95a4_150x.webp?v=1703149107"
          className="h-10 w-auto"
          alt="Worldwide Shipping"
        />
        <span className="font-semibold">WORLDWIDE SHIPPING</span>
      </div>

      {/* Handmade */}
      <div className="flex items-center gap-2" data-aos="fade-up" data-aos-delay="200">
        <img
          src="https://lucknowichikan.com/cdn/shop/files/2_50x_3b0030e0-dabf-4fd3-ab1e-0a381ffc300a_150x.webp?v=1703149519"
          className="h-10 w-auto"
          alt="Handmade"
        />
        <span className="font-semibold">100% HANDMADE</span>
      </div>
    </div>
  );
};

export default Header;
