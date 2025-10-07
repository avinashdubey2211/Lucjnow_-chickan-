

// import React, { useRef } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import { useNavigate } from "react-router-dom";

// import { Navigation, Pagination } from "swiper/modules";


// const products = [
//   {
//     img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
//     name: "Rayon Mukaish Kurta",
//     oldPrice: "3,499.00",
//     newPrice: "2,799.00",
//     save: "700.00",
//             path: "/card_detail_page",

//   },
//   {
//     img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_9796.jpg",
//     name: "Viscose Georgette Straight Kurta Set With 3D Work",
//     oldPrice: "2,999.00",
//     newPrice: "2,599.00",
//     save: "400.00",
//             path: "/card_detail_page",

//   },
//   {
//     img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/muslin_silk_kurta_656.jpg",
//     name: "Niya Muslin Short Kurta",
//     oldPrice: "2,999.00",
//     newPrice: "2,599.00",
//     save: "400.00",
//             path: "/card_detail_page",

//   },
//   {
//     img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_7228.jpg",
//     name: "Aafrin Muslin Short Kurta",
//     oldPrice: "2,999.00",
//     newPrice: "2,599.00",
//     save: "400.00",
//             path: "/card_detail_page",

//   },
//   {
//     img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_7195.jpg",
//     name: "Aafrin Muslin Short Kurta",
//     oldPrice: "2,999.00",
//     newPrice: "2,599.00",
//     save: "400.00",
//             path: "/card_detail_page",

//   },
//   {
//     img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/93CF815B-2BAF-41D0-BEF0-09480DAE3E0F.jpg",
//     name: "Aafrin Muslin Short Kurta",
//     oldPrice: "2,999.00",
//     newPrice: "2,599.00",
//     save: "400.00",
//             path: "/card_detail_page",

//   },
//   {
//     img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/muslin_kurta_sets_609.jpg",
//     name: "Niya Muslin Short Kurta",
//     oldPrice: "2,999.00",
//     newPrice: "2,599.00",
//     save: "400.00",
//             path: "/card_detail_page",

//   },
//   {
//     img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_72911.jpg",
//     name: "Viscose Georgette Resham Thread Straight Kurta Set",
//     oldPrice: "2,999.00",
//     newPrice: "2,599.00",
//     save: "400.00",
//             path: "/card_detail_page",

//   },
   
// ];

// const  Seller = () => {
//   const prevRef = useRef(null);
//   const nextRef = useRef(null);
//       const navigate = useNavigate();
  

//   return (
//     <div className="w-full px-6 py-5   relative">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <h2 className="text-2xl font-bold text-[#17595f]">Best Sellers</h2>
//         <p className="text-xs text-[#17595f] py-5 mt-1">
// Best-Selling Lucknawi Kurtis for Every Occasion
//         </p>
       
//       </div>

//       {/* Navigation Arrows */}
//       <div
//         ref={prevRef}
//         className="prev-btn absolute top-1/2 -left-4 -translate-y-1/2 z-10  cursor-pointer w-10 h-10 bg-amber-400 flex items-center justify-center rounded-full shadow hover:bg-[#17595f] hover:text-white transition text-xl font-bold"
//       >
//         &#8249;
//       </div>
//       <div
//         ref={nextRef}
//         className="next-btn absolute top-1/2 -right-4 -translate-y-1/2 z-10 cursor-pointer w-10 h-10 bg-amber-400 flex items-center justify-center  rounded-full shadow hover:bg-[#17595f] hover:text-white transition text-xl font-bold"
//       >
//         &#8250;
//       </div>

//       {/* Swiper */}
//       <Swiper
//         slidesPerView={4}
//         spaceBetween={20}
//         navigation={{
//           prevEl: prevRef.current,
//           nextEl: nextRef.current,
//         }}
//         onBeforeInit={(swiper) => {
//           swiper.params.navigation.prevEl = prevRef.current;
//           swiper.params.navigation.nextEl = nextRef.current;
//         }}
//         pagination={{ clickable: true }}
//         modules={[Navigation, Pagination]}
//         breakpoints={{
//           320: { slidesPerView: 1 },
//           640: { slidesPerView: 2 },
//           1024: { slidesPerView: 3 },
//           1280: { slidesPerView: 4 },
//         }}
//       >
//         {products.map((p, i) => (
//           <SwiperSlide key={i} className="flex justify-center pb-14">
          
//             <div
//                onClick={() => p.path && navigate(p.path)}

//              className="bg-white shadow-md rounded p-4 text-center hover:shadow-lg transition">
//               <img
//                 src={p.img}
//                 alt={p.name}
//                 className="w-full h-80 object-cover rounded"
//               />
//               <h3 className="mt-3 text-sm font-semibold text-[#17595f]">
//                 {p.name}
//               </h3>
//               <div className="flex justify-center gap-3 py-4 text-xs mt-2">
//                 <p className="line-through text-[#17595f]">Rs. {p.oldPrice}</p>
//                 <p className="text-[#17595f] font-bold">Rs. {p.newPrice}</p>
//                 <p className="text-green-600">Save Rs. {p.save}</p>
//               </div>
//               <div className="flex flex-wrap justify-center gap-2 mt-2">
//                 {["XS", "S", "M", "L", "XL", "XXL", "XXXL"].map((size) => (
//                   <span
//                     key={size}
//                     className="px-2 py-1 text-[11px] text-[#17595f] rounded cursor-pointer hover:bg-[#17595f] hover:text-white transition"
//                   >
//                     {size}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </SwiperSlide>
//         ))}

//         {/* 9th Slide: View All Products */}
//         <SwiperSlide className="flex justify-center pb-8">
//           <div className="rounded-lg p-4 flex items-center justify-center text-center w-full h-80">
//             <button className="text-[#17595f] font-semibold px-6 py-3 rounded hover:bg-yellow-500 transition">
//               View All 192 Products
//             </button>
//           </div>
//         </SwiperSlide>
//       </Swiper>
//     </div>
//   );
// };

// export default  Seller;


import React, { useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useNavigate } from "react-router-dom";
import { Navigation, Pagination } from "swiper/modules";
import AOS from "aos";
import "aos/dist/aos.css";


const products = [
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Rayon Mukaish Kurta",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
            path: "/card_detail_page",

  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_9796.jpg",
    name: "Viscose Georgette Straight Kurta Set With 3D Work",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
            path: "/card_detail_page",

  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/muslin_silk_kurta_656.jpg",
    name: "Niya Muslin Short Kurta",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
            path: "/card_detail_page",

  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_7228.jpg",
    name: "Aafrin Muslin Short Kurta",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
            path: "/card_detail_page",

  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_7195.jpg",
    name: "Aafrin Muslin Short Kurta",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
            path: "/card_detail_page",

  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/93CF815B-2BAF-41D0-BEF0-09480DAE3E0F.jpg",
    name: "Aafrin Muslin Short Kurta",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
            path: "/card_detail_page",

  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/muslin_kurta_sets_609.jpg",
    name: "Niya Muslin Short Kurta",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
            path: "/card_detail_page",

  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_72911.jpg",
    name: "Viscose Georgette Resham Thread Straight Kurta Set",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
            path: "/card_detail_page",

  },
   
];

const Seller = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="w-full px-4 sm:px-6 lg:px-16 py-10 relative bg-gray-50">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#17595f]" data-aos="fade-down">
          Best Sellers
        </h2>
        <p className="text-xs sm:text-sm text-[#17595f] py-5 mt-1" data-aos="fade-up">
          Best-Selling Lucknawi Kurtis for Every Occasion
        </p>
      </div>

      {/* Navigation Arrows */}
      <div
        ref={prevRef}
        className="prev-btn absolute top-1/2 -left-3 sm:-left-6 -translate-y-1/2 z-10 cursor-pointer w-10 h-10 sm:w-12 sm:h-12 bg-amber-400 flex items-center justify-center rounded-full shadow hover:bg-[#17595f] hover:text-white transition text-xl sm:text-2xl font-bold"
      >
        &#8249;
      </div>
      <div
        ref={nextRef}
        className="next-btn absolute top-1/2 -right-3 sm:-right-6 -translate-y-1/2 z-10 cursor-pointer w-10 h-10 sm:w-12 sm:h-12 bg-amber-400 flex items-center justify-center rounded-full shadow hover:bg-[#17595f] hover:text-white transition text-xl sm:text-2xl font-bold"
      >
        &#8250;
      </div>

      {/* Swiper */}
      <Swiper
        slidesPerView={1}
        spaceBetween={20}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        pagination={{ clickable: true }}
        modules={[Navigation, Pagination]}
        breakpoints={{
          640: { slidesPerView: 1 },   // Mobile
          768: { slidesPerView: 2 },   // Tablet
          1024: { slidesPerView: 3 },  // Laptop
          1280: { slidesPerView: 4 },  // Desktop
        }}
      >
        {products.map((p, i) => (
          <SwiperSlide key={i} className="flex justify-center pb-14">
            <div
              onClick={() => p.path && navigate(p.path)}
              data-aos="fade-left"
              className="bg-white shadow-md rounded-lg p-4 text-center hover:shadow-xl transition-transform transform hover:-translate-y-2 cursor-pointer w-full max-w-xs sm:max-w-sm"
            >
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-64 sm:h-72 md:h-80 object-cover rounded-md"
              />
              <h3 className="mt-3 text-sm sm:text-base font-semibold text-[#17595f]">
                {p.name}
              </h3>
              <div className="flex justify-center gap-3 py-2 mt-2 text-xs sm:text-sm flex-wrap">
                <p className="line-through text-[#17595f]">Rs. {p.oldPrice}</p>
                <p className="text-[#17595f] font-bold">Rs. {p.newPrice}</p>
                <p className="text-green-600">Save Rs. {p.save}</p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 mt-2">
                {["XS", "S", "M", "L", "XL", "XXL", "XXXL"].map((size) => (
                  <span
                    key={size}
                    className="px-2 py-1 text-[11px] sm:text-[12px] text-[#17595f] rounded cursor-pointer hover:bg-[#17595f] hover:text-white transition"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* 9th Slide: View All Products */}
        <SwiperSlide className="flex justify-center pb-8">
          <div
            className="rounded-lg p-4 flex items-center justify-center text-center w-full h-64 sm:h-72 md:h-80"
            data-aos="fade-up"
          >
            <button className="text-[#17595f] font-semibold px-6 py-3 rounded hover:bg-yellow-500 transition">
              View All 192 Products
            </button>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Seller;
