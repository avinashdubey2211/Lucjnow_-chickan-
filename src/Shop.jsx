// import React from "react";

// const Shop = () => {
//   return (
//     <div className="w-full px-6 py-5 relative">
//      <div className="text-center mb-8">
//         <h2 className="text-2xl font-bold text-[#17595f]">New Arrivals</h2>
//         <p className="text-[11px] text-[#17595f] py-5 mt-1">
// Explore our curated selection tailored to your unique tastes
//         </p>
//         <p className="text-sm text-[#17595f] mt-1 cursor-pointer hover:underline">
//           VIEW ALL
//         </p>
//       </div>
//     <div className="flex justify-center gap-6 p-6 bg-gray-100">
//       {/* Card 1 */}
//       <div className="bg-[#17595f] flex flex-col items-center p-4 rounded-lg w-64">
//         <img
//           src="https://lucknowichikan.com/cdn/shop/products/IMG-20221201-WA0036.jpg?v=1680907604&width=360"
//           alt="Kurta 1"
//           className="w-full h-64 object-cover rounded"
//         />
//         <h2 className="text-yellow-400 text-lg font-semibold mt-4">
//           Long Kurta 
//         </h2>
//         <h3 className="mt-2 px-4 py-2  text-white font-bold rounded">
//           Shop Now
//         </h3>
//       </div>

//       {/* Card 2 */}
//       <div className="bg-[#17595f] flex flex-col items-center p-4 rounded-lg w-64">
//         <img
//           src="https://lucknowichikan.com/cdn/shop/files/muslin_kurta_sets_609.jpg?v=1759322289&width=360"
//           alt="Kurta 2"
//           className="w-full h-64 object-cover rounded"
//         />
//         <h2 className="text-yellow-400 text-lg font-semibold mt-4">
//           Short Kurta 
//         </h2>
//         <h3 className="mt-2 px-4 py-2  text-white font-bold rounded">
//           Shop Now
//         </h3>
//       </div>

//       {/* Card 3 */}
//       <div className="bg-[#17595f] flex flex-col items-center p-4 rounded-lg w-64">
//         <img
//           src="https://lucknowichikan.com/cdn/shop/files/image00010.jpg?v=1724034646&width=360"
//           alt="Kurta 3"
//           className="w-full h-64 object-cover rounded"
//         />
//         <h2 className="text-yellow-400 text-lg font-semibold mt-4">
//          Kurta Set 
//         </h2>
//          <h3 className="mt-2 px-4 py-2  text-white font-bold rounded">
//           Shop Now
//         </h3>
//       </div>

//       {/* Card 4 */}
//       <div className="bg-[#17595f] flex flex-col items-center p-4 rounded-lg w-64">
//         <img
//           src="https://lucknowichikan.com/cdn/shop/files/lucknow_chikan_clothes.jpg?v=1759313197&width=360"
//           alt="Kurta 4"
//           className="w-full h-64 object-cover rounded"
//         />
//         <h2 className="text-yellow-400 text-lg font-semibold mt-4">
//           Bottom Wear
//         </h2>
//         <h3 className="mt-2 px-4 py-2  text-white font-bold rounded">
//           Shop Now
//         </h3>
//       </div>
//     </div>
//     </div>
//   );
// };

// export default Shop;
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import AOS from "aos";
import "aos/dist/aos.css";

const Shop = () => {
    const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // Initialize AOS
  }, []);

  return (
    <div className="w-full px-3 py-5 relative">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-[#17595f]">SHOP BY STYLE</h2>
        <p className="text-[11px] text-[#17595f] py-5 mt-1">
Explore our curated selection tailored to your unique tastes        </p>
        <p className="text-sm text-[#17595f] mt-1 cursor-pointer hover:underline">
          VIEW ALL
        </p>
      </div>

      <div className="flex justify-center gap-6 px-3 bg-gray-100 flex-wrap">
        {/* Card 1 */}
        <div
          className="bg-[#17595f] flex flex-col items-center p-4 rounded-lg w-72"
          data-aos="fade-left"
                onClick={() => navigate("/detail_page")}

        >
          <img
            src="https://lucknowichikan.com/cdn/shop/products/IMG-20221201-WA0036.jpg?v=1680907604&width=360"
            alt="Kurta 1"
            className="w-full h-64 object-cover rounded"
          />
          <h2 className="text-yellow-400 text-lg font-semibold mt-4">
            Long Kurta
          </h2>
          <h3 className="mt-2 px-4 py-2 text-white font-bold rounded">
            Shop Now
          </h3>
        </div>

        {/* Card 2 */}
        <div
          className="bg-[#17595f] flex flex-col items-center p-4 rounded-lg w-72"
          data-aos="fade-up-right"
          data-aos-delay="100"
                onClick={() => navigate("/detail_page")}

        >
          <img
            src="https://lucknowichikan.com/cdn/shop/files/muslin_kurta_sets_609.jpg?v=1759322289&width=360"
            alt="Kurta 2"
            className="w-full h-64 object-cover rounded"
          />
          <h2 className="text-yellow-400 text-lg font-semibold mt-4">
            Short Kurta
          </h2>
          <h3 className="mt-2 px-4 py-2 text-white font-bold rounded">
            Shop Now
          </h3>
        </div>

        {/* Card 3 */}
        <div
          className="bg-[#17595f] flex flex-col items-center p-4 rounded-lg w-72"
          data-aos="fade-right"
          data-aos-delay="200"
                onClick={() => navigate("/detail_page")}

        >
          <img
            src="https://lucknowichikan.com/cdn/shop/files/image00010.jpg?v=1724034646&width=360"
            alt="Kurta 3"
            className="w-full h-64 object-cover rounded"
          />
          <h2 className="text-yellow-400 text-lg font-semibold mt-4">
            Kurta Set
          </h2>
          <h3 className="mt-2 px-4 py-2 text-white font-bold rounded">
            Shop Now
          </h3>
        </div>

        {/* Card 4 */}
        <div
          className="bg-[#17595f] flex flex-col items-center p-4 rounded-lg w-72"
          data-aos="fade-up-left"
          data-aos-delay="300"
                onClick={() => navigate("/detail_page")}

        >
          <img
            src="https://lucknowichikan.com/cdn/shop/files/lucknow_chikan_clothes.jpg?v=1759313197&width=360"
            alt="Kurta 4"
            className="w-full h-64 object-cover rounded"
          />
          <h2 className="text-yellow-400 text-lg font-semibold mt-4">
            Bottom Wear
          </h2>
          <h3 className="mt-2 px-4 py-2 text-white font-bold rounded">
            Shop Now
          </h3>
        </div>
      </div>
    </div>
  );
};

export default Shop;
