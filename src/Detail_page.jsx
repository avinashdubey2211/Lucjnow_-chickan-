import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { IoIosArrowForward } from "react-icons/io";
import { FaInstagram, FaFacebook } from "react-icons/fa";



// const products = Array.from({ length: 56 }).map((_, i) => ({
//   img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
//   name: `Haniya Mulmul Cotton Chikankari Set ${i + 1}`,
//   oldPrice: "3,499.00",
//   newPrice: "2,799.00",
//   save: "700.00",
//   path: "/card_detail_page",
// }));
const products = [
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 1",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 2",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 3",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 4",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 5",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 6",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 7",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 8",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 9",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 10",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
    {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 1",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 2",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 3",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 4",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 5",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 6",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 7",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 8",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 9",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 10",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
    {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 1",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 2",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 3",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 4",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 5",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 6",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 7",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 8",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 9",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 10",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
    {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 1",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 2",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 3",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 4",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 5",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 6",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 7",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 8",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 9",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 10",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
    {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 1",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 2",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 3",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 4",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 5",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 6",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 7",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 8",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 9",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 10",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 8",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 9",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 10",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 8",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg",
    name: "Haniya Mulmul Cotton Chikankari Set 9",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/files/lucknow_chikankari_kurta3.jpg?v=1759316632&width=420",
    name: "Haniya Mulmul Cotton Chikankari Set 10",
    oldPrice: "3,499.00",
    newPrice: "2,799.00",
    save: "700.00",
    path: "/card_detail_page",
  },

];


  const options = [
    "Featured",
    "Best selling",
    "Alphabetically, A-Z",
    "Alphabetically, Z-A",
    "Price, low to high",
    "Price, high to low",
    "Date, old to new",
    "Date, new to old",
  ];


const bestSellingItems = [
  { name: "Ragini Mulmul Kurta" },
  { name: "Rayon Mukaish Kurta" },
  { name: "Modal Ana Kurta" },
  { name: "Gurjeet Modal Cotton Co-ord Set" },
  { name: "Chanderi Silk Kurta" },
  { name: "Georgette Kurta" },
  { name: "Mulmul Kurta Set" },
  { name: "Embroidered Cotton Kurta" },
  { name: "Rayon Printed Kurta" },
  { name: "Modal Long Kurta" },]

const filters = {
  availability: ["In stock (83)", "Out of stock (58)"],
  productType: ["Kurta (62)", "Long Kurta (16)", "Short Kurta (5)"],
  moreFilters: [
    "Best Sellers (11)",
    "Chanderi Silk (2)",
    "Georgette (1)",
    "Kurta (84)",
    "Modal (41)",
    "Mulmul (22)",
    "Muslin (2)",
    "New Arrivals (70)",
    "Rayon (13)",
    "Sale (62)",
  ],
};
const Detail_page = () => {
   const [price, setPrice] = useState([0, 2999]);
  const [expanded, setExpanded] = useState({
    availability: true,
    price: true,
    productType: true,
    moreFilters: true,
  });

  const toggleExpand = (category) => {
    setExpanded((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  const renderCheckboxList = (category, items) => (
    <div className={`${expanded[category] ? "block" : "hidden"} mt-2`}>
      {items.map((item, i) => (
        <label
          key={i}
          className="flex items-center justify-between bg-white p-2 rounded mb-2 cursor-pointer hover:bg-[#17595f] hover:text-white transition"
        >
          <span>{item}</span>
          <input type="checkbox" className="accent-[#17595f]" />
        </label>
      ))}
    </div>
  );
 const [selected, setSelected] = useState("Featured");

  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 28;
  const totalPages = Math.ceil(products.length / cardsPerPage);

  useEffect(() => {
    AOS.init({ duration: 700, offset: 100 });
  }, []);

  const startIndex = (currentPage - 1) * cardsPerPage;
  const visibleProducts = products.slice(startIndex, startIndex + cardsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#fef9f3]">
      {/* Header */}
      <div className="w-full bg-[#17595f] py-5 flex items-center justify-center shadow-md">
        <h1
          className="text-2xl md:text-3xl font-bold text-white tracking-wide"
          data-aos="fade-down"
        >
          Short Kurtas Collection
        </h1>
      </div>

      {/* Main Section */}
      <div className="flex flex-col md:flex-row w-full min-h-[90vh]">
        {/* Left Section */}
     <div
  className="w-full sm:w-1/2 md:w-[25%] lg:w-[20%] bg-[#dab6a2] p-4 sm:p-6 md:p-8"
  data-aos="fade-right"
>
  {/* Availability */}
  <div className="mb-4 sm:mb-6 cursor-pointer" onClick={() => toggleExpand("availability")}>
    <div className="flex justify-between items-center text-[#17595f] font-semibold">
      <span>Availability</span>
      <IoIosArrowForward
        className={`transition-transform duration-300 ${
          expanded.availability ? "rotate-90 text-[#17595f]" : "rotate-0 text-[#17595f]"
        }`}
      />
    </div>
    {renderCheckboxList("availability", filters.availability)}
  </div>

  {/* Price */}
  <div className="mb-4 sm:mb-6 cursor-pointer" onClick={() => toggleExpand("price")}>
    <div className="flex justify-between items-center text-[#17595f] font-semibold">
      <span>Price</span>
      <IoIosArrowForward
        className={`transition-transform duration-300 ${
          expanded.price ? "rotate-90 text-[#17595f]" : "rotate-0 text-[#17595f]"
        }`}
      />
    </div>
    {expanded.price && (
      <div className="mt-2 bg-white p-4 rounded">
        <div className="flex justify-between text-sm text-[#17595f] mb-2">
          <span>Rs. {price[0]}</span>
          <span>Rs. {price[1]}</span>
        </div>
        <input
          type="range"
          min="0"
          max="2999"
          value={price[1]}
          onChange={(e) => setPrice([0, +e.target.value])}
          className="w-full"
        />
      </div>
    )}
  </div>

  {/* Product Type */}
  <div className="mb-4 sm:mb-6 cursor-pointer" onClick={() => toggleExpand("productType")}>
    <div className="flex justify-between items-center text-[#17595f] font-semibold">
      <span>Product Type</span>
      <IoIosArrowForward
        className={`transition-transform duration-300 ${
          expanded.productType ? "rotate-90 text-[#17595f]" : "rotate-0 text-[#17595f]"
        }`}
      />
    </div>
    {renderCheckboxList("productType", filters.productType)}
  </div>

  {/* More Filters */}
  <div className="mb-4 sm:mb-6 cursor-pointer" onClick={() => toggleExpand("moreFilters")}>
    <div className="flex justify-between items-center text-[#17595f] font-semibold">
      <span>More Filters</span>
      <IoIosArrowForward
        className={`transition-transform duration-300 ${
          expanded.moreFilters ? "rotate-90 text-[#17595f]" : "rotate-0 text-[#17595f]"
        }`}
      />
    </div>
    {renderCheckboxList("moreFilters", filters.moreFilters)}
  </div>
</div>


        {/* Right Section */}
        
        <div
          className="w-full md:w-[80%] bg-white  md:p-10"
          data-aos="fade-left"
        >
        

          {/* 192 PRODUCT */}
          
             <div className="w-full flex items-center bg-[#17595f] justify-between px-4 py-3 border-b border-gray-200">
      {/* Left side - product count */}
      <p className="text-sm text-white font-medium">192 products</p>

      {/* Right side - dropdown */}
      <div className="relative">
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="appearance-none border border-gray-300  text-sm rounded-md py-2 pl-3 pr-8 cursor-pointer bg-white text-black font-medium focus:outline-none"
        >
          {options.map((opt, index) => (
            <option key={index} value={opt}>
              {opt}
            </option>
          ))}
        </select>

        {/* Dropdown arrow */}
        <span className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none text-black">
          ▼
        </span>
      </div>
    </div>
          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {visibleProducts.map((p, i) => (
              <div
                key={i}
                data-aos="zoom-in"
                onClick={() => p.path && navigate(p.path)}
                className="bg-white rounded-lg shadow-md border border-gray-100 p-4 text-center cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-64 object-cover rounded-md"
                />
                <h3 className="mt-3 text-sm md:text-base font-semibold text-[#17595f]">
                  {p.name}
                </h3>

              <div className="mt-2 text-center">
  {/* Line 1: Old + New Price */}
  <div className="flex justify-center items-center gap-2 text-sm">
    <p className="line-through text-gray-400">₹{p.oldPrice}</p>
    <p className="text-[#17595f] font-semibold">₹{p.newPrice}</p>
  </div>

  {/* Line 2: Save Amount */}
  <div className="text-green-600 text-xs mt-1  py-1 font-medium">
    Save ₹{p.save}
  </div>
</div>


                <div className="flex flex-wrap justify-center gap-2 mt-3">
                  {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
                    <span
                      key={size}
                      className="px-2 py-1 text-[11px] border border-[#17595f] text-[#17595f] rounded-md cursor-pointer hover:bg-[#17595f] hover:text-white transition"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center mt-12 gap-3 text-[#17595f] font-semibold">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-3 py-1 rounded-full text-sm ${
                currentPage === 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-gray-100 hover:bg-[#17595f] hover:text-white transition"
              }`}
            >
              Prev
            </button>

            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => handlePageChange(index + 1)}
                className={`px-3 py-1 rounded-full text-sm ${
                  currentPage === index + 1
                    ? "bg-[#17595f] text-white"
                    : "bg-gray-100 hover:bg-[#17595f] hover:text-white transition"
                }`}
              >
                {index + 1}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-3 py-1 rounded-full text-sm ${
                currentPage === totalPages
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-gray-100 hover:bg-[#17595f] hover:text-white transition"
              }`}
            >
              Next
            </button>
          </div>
        </div>
      
        
      </div>

      {/* fooder */}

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
    </div>
  );
};

export default Detail_page;
