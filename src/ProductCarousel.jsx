
// import React, { useRef } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import { Navigation, Pagination } from "swiper/modules";
// import { useNavigate } from "react-router-dom";



// const products = [
//   {
//     img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
//     name: "Haniya Mulmul Cotton Chikankari Set",
//     oldPrice: "3,499.00",
//     newPrice: "2,799.00",
//     save: "700.00",
//         path: "/card_detail_page", // <-- ye add karo

//   },
//   {
//     img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurti_online_shopping_522.jpg",
//     name: "Haniya Mulmul Cotton Chikankari Set",
//     oldPrice: "2,999.00",
//     newPrice: "2,599.00",
//     save: "400.00",
//         path: "/card_detail_page", // <-- ye add karo

//   },
//   {
//     img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/chikankari_mulmul_kurta_482.jpg",
//     name: "Haniya Mulmul Cotton Chikankari Set",
//     oldPrice: "2,999.00",
//     newPrice: "2,599.00",
//     save: "400.00",
//         path: "/card_detail_page", // <-- ye add karo

//   },
//   {
//     img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_cotton_kurtis_41.jpg",
//     name: "Haniya Mulmul Cotton Chikankari Set",
//     oldPrice: "2,999.00",
//     newPrice: "2,599.00",
//     save: "400.00",
//         path: "/card_detail_page", // <-- ye add karo

//   },
//   {
//     img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/lucknow_chikankari_kurta3.jpg",
//     name: "Modal Soft Cotton Co-ord Set",
//     oldPrice: "2,999.00",
//     newPrice: "2,599.00",
//     save: "400.00",
//         path: "/card_detail_page", // <-- ye add karo

//   },
//   {
//     img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/chikankari_mulmul_kurta_953.jpg",
//     name: "Haniya Mulmul Cotton Chikankari Set",
//     oldPrice: "2,999.00",
//     newPrice: "2,599.00",
//     save: "400.00",
//   },
//   {
//     img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_1196.jpg",
//     name: "Swati Rathi In Viscose Georgette Straight Kurta Set With 3D Work",
//     oldPrice: "2,999.00",
//     newPrice: "2,599.00",
//     save: "400.00",
//         path: "/card_detail_page", // <-- ye add karo

//   },
//   {
//     img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_72911.jpg",
//     name: "Viscose Georgette Straight Kurta Set With 3D Work",
//     oldPrice: "2,999.00",
//     newPrice: "2,599.00",
//     save: "400.00",
//         path: "/card_detail_page", // <-- ye add karo

//   },
   
// ];

// const ProductCarousel = () => {
//   const prevRef = useRef(null);
//   const nextRef = useRef(null);
//     const navigate = useNavigate();  


//   return (
    
//     <div className="w-full px-6 py-5   relative">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <h2 className="text-2xl font-bold text-[#17595f]">New Arrivals</h2>
//         <p className="text-xs text-[#17595f] py-5 mt-1">
//           NEW SEASON, NEW STYLES: EXPLORE OUR LATEST CHIKANKARI COLLECTION
//         </p>
//         <p className="text-sm text-[#17595f] mt-1 cursor-pointer hover:underline">
//           VIEW ALL
//         </p>
//       </div>

//       {/* Navigation Arrows */}
//       <div
//         ref={prevRef}
//         className="prev-btn absolute top-1/2 -left-4 -translate-y-1/2 z-10 cursor-pointer w-10 h-10 flex items-center justify-center bg-amber-400 rounded-full shadow hover:bg-[#17595f] hover:text-white transition text-xl font-bold"
//       >
//         &#8249;
//       </div>
//       <div
//         ref={nextRef}
//         className="next-btn absolute top-1/2 -right-4 -translate-y-1/2 z-10 cursor-pointer w-10 h-10 flex items-center justify-center bg-amber-400 rounded-full shadow hover:bg-[#17595f] hover:text-white transition text-xl font-bold"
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
//                   onClick={() => p.path && navigate(p.path)} // <-- conditional navigation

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

// export default ProductCarousel;
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const products = [
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurti_online_shopping_522.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/chikankari_mulmul_kurta_482.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_cotton_kurtis_41.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/lucknow_chikankari_kurta3.jpg",
    name: "Modal Soft Cotton Co-ord Set",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/chikankari_mulmul_kurta_953.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_1196.jpg",
    name: "Swati Rathi In Viscose Georgette Straight Kurta Set With 3D Work",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_72911.jpg",
    name: "Viscose Georgette Straight Kurta Set With 3D Work",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
    path: "/card_detail_page",
  },
];

const animationVariants = [
  { opacity: 0, y: 30, rotate: -2 },
  { opacity: 0, y: 30, rotate: 2 },
  { opacity: 0, y: 20, rotate: 0 },
  { opacity: 0, y: 25, rotate: -1 },
];

const ProductCarousel = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const navigate = useNavigate();

  return (
    <div className="w-full px-4 md:px-6 py-5 relative">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-[#17595f]">
          New Arrivals
        </h2>
        <p className="text-xs md:text-sm text-[#17595f] py-2 mt-1">
          NEW SEASON, NEW STYLES: EXPLORE OUR LATEST CHIKANKARI COLLECTION
        </p>
        <p className="text-sm text-[#17595f] mt-1 cursor-pointer hover:underline">
          VIEW ALL
        </p>
      </div>

      {/* Navigation Arrows */}
      <div
        ref={prevRef}
        className="prev-btn absolute top-1/2 -left-4 -translate-y-1/2 z-10 cursor-pointer w-10 h-10 flex items-center justify-center bg-amber-400 rounded-full shadow hover:bg-[#17595f] hover:text-white transition text-xl font-bold"
      >
        &#8249;
      </div>
      <div
        ref={nextRef}
        className="next-btn absolute top-1/2 -right-4 -translate-y-1/2 z-10 cursor-pointer w-10 h-10 flex items-center justify-center bg-amber-400 rounded-full shadow hover:bg-[#17595f] hover:text-white transition text-xl font-bold"
      >
        &#8250;
      </div>

      {/* Swiper */}
      <Swiper
        slidesPerView={4}
        spaceBetween={20}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        pagination={{ clickable: true }}
        modules={[Navigation, Pagination, Autoplay]}
        breakpoints={{
          320: { slidesPerView: 1, spaceBetween: 10 },
          640: { slidesPerView: 2, spaceBetween: 15 },
          768: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 20 },
          1280: { slidesPerView: 4, spaceBetween: 25 },
        }}
      >
        {products.map((p, i) => (
          <SwiperSlide key={i} className="flex justify-center pb-10">
            <motion.div
              onClick={() => p.path && navigate(p.path)}
              className="bg-white shadow-md rounded p-4 text-center cursor-pointer"
              whileHover={{ scale: 1.05, y: -5 }}
              initial={animationVariants[i % animationVariants.length]}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20, delay: i * 0.1 }}
            >
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-72 md:h-80 object-cover rounded"
              />
              <h3 className="mt-3 text-sm md:text-base font-semibold text-[#17595f]">
                {p.name}
              </h3>
              <div className="flex justify-center gap-3 py-2 text-xs md:text-sm mt-2 flex-wrap">
                <p className="line-through text-[#17595f]">Rs. {p.oldPrice}</p>
                <p className="text-[#17595f] font-bold">Rs. {p.newPrice}</p>
                <p className="text-green-600">Save Rs. {p.save}</p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 mt-2">
                {["XS", "S", "M", "L", "XL", "XXL", "XXXL"].map((size) => (
                  <span
                    key={size}
                    className="px-2 py-1 text-[11px] text-[#17595f] rounded cursor-pointer hover:bg-[#17595f] hover:text-white transition"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </motion.div>
          </SwiperSlide>
        ))}

        {/* Last Slide: View All */}
        <SwiperSlide className="flex justify-center pb-8">
          <motion.div
            className="rounded-lg p-4 flex items-center justify-center text-center w-full h-72 md:h-80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <button className="text-[#17595f] font-semibold px-6 py-3 rounded hover:bg-yellow-500 transition">
              View All 192 Products
            </button>
          </motion.div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default ProductCarousel;
