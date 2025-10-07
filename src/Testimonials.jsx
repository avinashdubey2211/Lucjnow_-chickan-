

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";


const products = [
  {
    img: "https://lucknowichikan.com/cdn/shop/files/WhatsApp_Image_2024-01-16_at_23.51.25_2.jpg?v=1705488590",
    name: "Rayon Mukaish Kurta",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/files/WhatsApp_Image_2024-01-16_at_23.51.25.jpg?v=1705488591",
    name: "Viscose Georgette Straight Kurta Set With 3D Work",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/files/WhatsApp_Image_2024-01-16_at_23.51.21_1.jpg?v=1705488590",
    name: "Niya Muslin Short Kurta",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/files/WhatsApp_Image_2024-01-16_at_23.51.23.jpg?v=1705488590",
    name: "Aafrin Muslin Short Kurta",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/files/WhatsApp_Image_2023-03-25_at_12.41.09_AM.jpg?v=1680431349",
    name: "Aafrin Muslin Short Kurta",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/files/WhatsApp_Image_2024-01-16_at_23.51.23_1.jpg?v=1705488591",
    name: "Aafrin Muslin Short Kurta",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/files/WhatsApp_Image_2024-01-16_at_23.51.23_2.jpg?v=1705488591",
    name: "Niya Muslin Short Kurta",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/files/WhatsApp_Image_2023-03-25_at_12.41.12_AM_1.jpg?v=1680430730",
    name: "Viscose Georgette Resham Thread Straight Kurta Set",
    oldPrice: "2,999.00",
    newPrice: "2,599.00",
    save: "400.00",
  },
   
];

const  Testimonials = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <div className="w-full px-6 py-5   relative">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-[#17595f]">TESTIMONIALS</h2>
        <p className="text-xs text-[#17595f] py-5 mt-1">
WHAT OUR CUSTOMERS ARE SAYING
        </p>
       
      </div>

      {/* Navigation Arrows */}
      <div
        ref={prevRef}
        className="prev-btn absolute top-1/2 -left-4 -translate-y-1/2 z-10  cursor-pointer w-10 h-10 bg-amber-400 flex items-center justify-center rounded-full shadow hover:bg-[#17595f] hover:text-white transition text-xl font-bold"
      >
        &#8249;
      </div>
      <div
        ref={nextRef}
        className="next-btn absolute top-1/2 -right-4 -translate-y-1/2 z-10 cursor-pointer w-10 h-10 bg-amber-400 flex items-center justify-center  rounded-full shadow hover:bg-[#17595f] hover:text-white transition text-xl font-bold"
      >
        &#8250;
      </div>

      {/* Swiper */}
      <Swiper
        slidesPerView={4}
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
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
      >
        {products.map((p, i) => (
          <SwiperSlide key={i} className="flex justify-center pb-14">
            <div className="bg-white shadow-md rounded p-4 text-center hover:shadow-lg transition">
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-[550px] object-cover rounded"
              />
            
              
              
            </div>
          </SwiperSlide>
        ))}

        {/* 9th Slide: View All Products */}
        <SwiperSlide className="flex justify-center pb-8">
          <div className="rounded-lg p-4 flex items-center justify-center text-center w-full h-80">
            <button className="text-[#17595f] font-semibold px-6 py-3 rounded hover:bg-yellow-500 transition">
              View All 192 Products
            </button>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default  Testimonials;
