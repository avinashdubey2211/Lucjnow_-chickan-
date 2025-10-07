

// import React, { useState } from "react";
// import { IoIosArrowForward } from "react-icons/io";
// import { FaInstagram, FaFacebook } from "react-icons/fa";


// const productsData = [
//   {
//     id: "gid://shopify/Product/9831881408832",
//     title: "Haniya Mulmul Cotton Chikankari Set",
//     vendor: "Lucknowi Chikan Store",
//     availableForSale: true,
//     onlineStoreUrl:
//       "https://lucknowichikan.com/products/haniya-mulmul-cotton-chikankari-set-grey",
//     price: 2799.00,
//     compareAtPrice: 3499.00,
//     colors: [
//       { name: "Baby Pink", hex: "#2e0b5a", image: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_1683.jpg" },
//       { name: "Lavender", hex: "#ff69ca", image: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_9796.jpg" },
//       { name: "Yellow", hex: "#FFEB99", image: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_1662.jpg" },
//       { name: "Maroon", hex: "#800000", image: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_72911.jpg" },
//     ],
//     sizes: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
//   },
// ];

// const Detail_page = () => {
//   const product = productsData[0];
//   const [activeIndex, setActiveIndex] = useState(null);
//   const [selectedColor, setSelectedColor] = useState(product.colors[0]);
//   const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
//   const [quantity, setQuantity] = useState(1);
//   const saveAmount = product.compareAtPrice - product.price;

//   return (
//     <>
//     <div className="w-full h-full ">
//     <div className="w-full min-h-screen p-4 md:p-8 bg-gray-50">
//       {/* Breadcrumb */}
     

//       <div className="flex flex-col lg:flex-row gap-8">
//         {/* Left Section - Images */}
//         <div className="w-full lg:w-1/2 flex flex-col md:flex-row gap-4 lg:gap-6 sticky top-20">
//           {/* Thumbnails */}
//           <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-x-visible">
//             {product.colors.map((color) => (
//               <img
//                 key={color.name}
//                 src={color.image}
//                 alt={color.name}
//                 className={`w-20 h-28 md:w-28 md:h-37 object-cover rounded cursor-pointer border-2 ${
//                   selectedColor.name === color.name
//                     ? "border-black"
//                     : "border-gray-300"
//                 }`}
//                 onClick={() => setSelectedColor(color)}
//               />
//             ))}
//           </div>
//           {/* Main Image */}
//           <img
//             src={selectedColor.image}
//             alt={product.title}
//             className="w-full md:flex-1 h-[300px] sm:h-[400px] md:h-[500px] lg:h-[620px] object-cover rounded"
//           />
//         </div>

//         {/* Right Section - Details */}
//         <div className="w-full lg:w-1/2 flex flex-col gap-4 overflow-y-scroll max-h-screen scrollbar-hide">
//          <p className="text-sm text-gray-500 mb-4">
//         Home › <span className="font-semibold">{product.title}</span>
//       </p>
//           <h1 className="text-2xl md:text-3xl font-bold">{product.title}</h1>
//           {/* <p className="text-gray-600">{product.vendor}</p> */}

//           {/* Price */}
//           <div className="flex items-center gap-4 text-lg md:text-xl">
//             <p className="font-bold text-[#15575d]">₹{product.price}</p>
//             {product.compareAtPrice && (
//               <p className="line-through  text-[#608b8e]">₹{product.compareAtPrice}</p>
//             )}
//             {saveAmount > 0 && (
//               <p className="text-[#5dbd30] font-medium">Save ₹{saveAmount}</p>
//             )}
//           </div>

//           {/* Color Selector */}
//           <div className="flex items-center border-t py-4 border-gray-200 gap-2 flex-wrap mt-2">
//             <strong>Color:</strong>
//             {product.colors.map((color) => (
//               <button
//                 key={color.name}
//                 onClick={() => setSelectedColor(color)}
//                 className={`flex items-center gap-1 px-2 py-1 border rounded ${
//                   selectedColor.name === color.name
//                     ? "border-black"
//                     : "border-gray-300"
//                 }`}
//               >
//                 <span
//                   className="w-4 h-4 rounded-full border border-gray-400"
//                   style={{ backgroundColor: color.hex }}
//                 ></span>
//                 <span className="text-sm">{color.name}</span>
//               </button>
//             ))}
//           </div>

//           {/* Size Selector */}
//           <div className="flex items-center gap-2 py-1 flex-wrap">
//             <strong>Size:</strong>
//             {product.sizes.map((size) => (
//               <button
//                 key={size}
//                 onClick={() => setSelectedSize(size)}
//                 className={`px-3 py-1 border rounded text-sm ${
//                   selectedSize === size
//                     ? "bg-green-800 text-white border-green-800"
//                     : "border-gray-300"
//                 }`}
//               >
//                 {size}
//               </button>
//             ))}
//             <a href="#" className="ml-auto text-sm text-green-800 underline">
//               Size Chart
//             </a>
//           </div>

//           {/* Quantity */}
//           <div className="flex items-center gap-4 mt-2">
//             <strong>Quantity:</strong>
//             <div className="flex items-center border rounded w-max">
//               <button
//                 className="px-3 py-1"
//                 onClick={() => setQuantity(Math.max(1, quantity - 1))}
//               >
//                 -
//               </button>
//               <span className="px-4">{quantity}</span>
//               <button className="px-3 py-1" onClick={() => setQuantity(quantity + 1)}>
//                 +
//               </button>
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex flex-col gap-3 mt-4">
//             <button className="w-full bg-[#00484f] text-white py-3 rounded hover:bg-white hover:text-[#00484f] border border-[#00484f]">
//               Add To Cart
//             </button>
//             <button className="w-full bg-[#00484f] text-white py-3 rounded hover:bg-white hover:text-[#00484f] border border-[#00484f]">
//               Buy It Now
//             </button>
//           </div>

//           {/* Accordion Info */}
//           <div className="mt-6 flex flex-col gap-3">
//             {[
//               { title: "Product Details", content: `Fabric: Mulmul cotton\nLength: Top - 46 Inches\nBottom (Afghani Pant) - 39 Inches\nDupatta - 2.5 m\nStyle: Kurta Set\nEmbroidery: Lucknowi Hand Embroidery Work\nIn Bag: Kurta, Pant and Dupatta Only` },
//               { title: "Shipping & Delivery", content: `Orders are dispatched within 2-4 business days of the customer placing the order.\nDelivery of the product is estimated to take 6-10 business days normally.` },
//               { title: "More Information / Trivia", content: `Chikankari is an Art of delicate handwork of Lucknow. It is a handcrafted process where the wooden blocks are manually carved in various designs, and the natural stew for printing is prepared, and printed on the cloth. The chikankari craftsmen then use ten ary of the needlecraft embroidery, and perform the needlework artistically. There are 32 stitches of chikankari broadly classified into Raised stitch, Embossed and Flat stitch.` },
//             ].map((item, idx) => (
//               <div key={idx}>
//                 <div
//                   className="flex justify-between items-center cursor-pointer border-b px-4 py-2 hover:bg-gray-100 text-lg font-medium"
//                   onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
//                 >
//                   <span className="text-[#15575d]">{item.title}</span>
//                   <IoIosArrowForward className={`text-orange-500 transition-transform ${activeIndex === idx ? "rotate-90" : ""}`} />
//                 </div>
//                 {activeIndex === idx && (
//                   <div className="pl-4 text-gray-900 whitespace-pre-line text-sm md:text-base">
//                     {item.content}
//                   </div>
//                 )}
//               </div>
//             ))}

//             {/* Ask a Question */}
//             <div>
//               <div
//                 className="flex justify-between items-center cursor-pointer border-b px-4 py-2 hover:bg-gray-100 text-lg font-medium"
//                 onClick={() => setActiveIndex(activeIndex === 3 ? null : 3)}
//               >
//                 <span className="text-[#15575d]">Ask a Question</span>
//                 <IoIosArrowForward className={`text-orange-500 transition-transform ${activeIndex === 3 ? "rotate-90" : ""}`} />
//               </div>
//               {activeIndex === 3 && (
//                 <div className="pl-4 mt-2 flex flex-col gap-3 text-sm md:text-base">
//                   <label>Name</label>
//                   <input type="text" placeholder="Name" className="border p-2 rounded w-full" />
//                   <label>Email</label>
//                   <input type="email" placeholder="Email" className="border p-2 rounded w-full" />
//                   <label>Message</label>
//                   <textarea placeholder="Message" className="border p-2 rounded w-full" rows={4}></textarea>
//                   <button className="bg-orange-500 text-white px-6 py-2 w-max rounded hover:bg-orange-600">
//                     Send
//                   </button>
//                   <p className="text-xs text-gray-800">
//                     This site is protected by hCaptcha and the hCaptcha Privacy Policy and Terms of Service apply.
//                   </p>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>



// {/* RECENTLY VIEWED */}

//    <div className="w-full px-4 sm:px-6 lg:px-5 py-5">
//   {/* Header */}
//   <div className="text-center mb-8">
//     <h2 className="text-2xl font-bold text-[#17595f]">RECENTLY VIEWED</h2>
//     <p className="text-xs text-[#17595f] py-2 mt-1">
//       NEW SEASON, NEW STYLES: EXPLORE OUR LATEST CHIKANKARI COLLECTION
//     </p>
//     <p className="text-sm text-[#17595f] mt-1 cursor-pointer hover:underline">
//       VIEW ALL
//     </p>
//   </div>


// {/* RECENTLY VIEWED */}
  
// <div className="w-full  px-4 sm:px-6 lg:px-4 py-5">
//   {/* Cards */}
//   <div className="flex flex-wrap md:flex-nowrap  md:grid-cols-2 sm:grid-cols-1 justify-center gap-6">
//     {/* Card 1 */}
//     <div className="bg-white  shadow-md rounded p-4 text-center hover:shadow-lg transition w-full sm:w-1/2 ">
//       <img
//         src="https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_cotton_chikankari_kurti_405.jpg"
//         alt="Product 1"
//         className="w-full h-96 object-cover rounded"
//       />
//       <h3 className="mt-3 text-sm font-semibold text-[#17595f]">
//         Haniya Mulmul Cotton Chikankari Set
//       </h3>
//       <div className="flex justify-center gap-2 py-2 text-xs mt-2">
//         <p className="line-through text-[#17595f]">Rs. 3,499.00</p>
//         <p className="text-[#17595f] font-bold">Rs. 2,799.00</p>
//       </div>
//     </div>

//     {/* Card 2 */}
//     <div className="bg-white shadow-md rounded p-4 text-center hover:shadow-lg transition w-full sm:w-1/2 ">
//       <img
//         src="https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg"
//         alt="Product 2"
//         className="w-full  h-96 object-cover rounded"
//       />
//       <h3 className="mt-3 text-sm font-semibold text-[#17595f]">
//         Haniya Mulmul Cotton Chikankari Set
//       </h3>
//       <div className="flex justify-center gap-2 py-2 text-xs mt-2">
//         <p className="line-through text-[#17595f]">Rs. 2,999.00</p>
//         <p className="text-[#17595f] font-bold">Rs. 2,599.00</p>
//       </div>
//     </div>

//     {/* Card 3 */}
//     <div className="bg-white shadow-md rounded p-4 text-center hover:shadow-lg transition w-full sm:w-1/2 ">
//       <img
//         src="https://cdn.shopify.com/s/files/1/0735/0966/7136/files/chikankari_mulmul_kurta_482.jpg"
//         alt="Product 3"
//         className="w-full  h-96 object-cover rounded"
//       />
//       <h3 className="mt-3 text-sm font-semibold text-[#17595f]">
//         Haniya Mulmul Cotton Chikankari Set
//       </h3>
//       <div className="flex justify-center gap-2 py-2 text-xs mt-2">
//         <p className="line-through text-[#17595f]">Rs. 2,999.00</p>
//         <p className="text-[#17595f] font-bold">Rs. 2,599.00</p>
//       </div>
//     </div>

//     {/* Card 4 */}
//     <div className="bg-white shadow-md rounded p-4 text-center hover:shadow-lg transition w-full sm:w-1/2 ">
//       <img
//         src="https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_cotton_kurtis_41.jpg"
//         alt="Product 4"
//         className="w-full  h-96 object-cover rounded"
//       />
//       <h3 className="mt-3 text-sm font-semibold text-[#17595f]">
//         Haniya Mulmul Cotton Chikankari Set
//       </h3>
//       <div className="flex justify-center gap-2 py-2 text-xs mt-2">
//         <p className="line-through text-[#17595f]">Rs. 2,999.00</p>
//         <p className="text-[#17595f] font-bold">Rs. 2,599.00</p>
//       </div>
//     </div>


//   </div>
// </div>


// {/* INSTA */}

//  <div className="w-full px-6 py-2">
//       <div className="text-center mb-8">
//         {/* Header */}
//         <div className="flex items-center justify-center gap-2">
//           <h2 className="text-xl md:text-2xl font-semibold text-[#17595f] leading-none">
//             Love from
//           </h2>
//           <img
//             src="https://lucknowichikan.com/cdn/shop/files/Frame_1.png?v=1718829217"
//             alt="Love from"
//             className="h-6 md:h-8 w-auto"
//           />
//           <span className="text-xl md:text-2xl font-semibold text-[#17595f] leading-none">
//             insta
//           </span>
//         </div>

//         {/* Subtitle */}
//         <p className="flex py-5 mt-1 justify-center">
//           <span className="text-xs text-[#17595f]">shop looks featured on </span>
//           <span className="text-xs text-[#031516] ml-1">@lucknowichikan</span>
//         </p>

//         {/* Images Grid */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
//           {/* Row 1 */}
//           <img
//             src="https://scontent.cdninstagram.com/v/t51.71878-15/557423281_1999008787515611_9217699051322959087_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=b-AG3JgVXZcQ7kNvwFZEiFk&_nc_oc=Adn_aQXbkWDPYcYZA3aUSksil0YrVvU-sfSdHQnxJM7iVAJKB1cxndo823tOWMLkXYY&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_Afeto1oJc1uRY9AEtttMUrB9Oq3fQVst1Vpmuw_TrjnxxQ&oe=68E92143"
//             alt="Insta 1"
//             className="w-full h-[470px] object-cover rounded"
//           />
//           <img
//             src="https://scontent.cdninstagram.com/v/t51.71878-15/544110826_24468122216182710_911134513046440514_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=104&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=Jgy0CwCa1psQ7kNvwGJ1PRF&_nc_oc=Adm5o4Nzmn9c_AOA_lC_fzGcaPXGgJEH4fBJE5ONjrTC6beOXRA2NbhuDcVz380JjDg&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AfeQE55VXOx4WRzR9pvF4HERePTsbU_H_aqhq83TglRDRA&oe=68E90942"
//             alt="Insta 2"
//             className="w-full h-[470px]  object-cover rounded"
//           />
//           <img
//             src="https://scontent.cdninstagram.com/v/t51.82787-15/544150563_17980021973870473_8765939302187829712_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=ZF3cF3GBKbgQ7kNvwE-inQT&_nc_oc=Adkv7JGWFQtnlmfqrtXCsxEjWh8xPEpMEtLgoSo-sflhivN-WFnp3ookQOz-VsddJi4&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AfeRSEtc8aa_2TlW3eD8pNTD0K5sC4L9hRUBBw6xSf2qhg&oe=68E92EE6"
//             alt="Insta 3"
//             className="w-full h-[470px]  object-cover rounded"
//           />
//           <img
//             src="https://scontent.cdninstagram.com/v/t51.71878-15/540534842_653220941168184_152704978832181405_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=AOwW3dvJIjQQ7kNvwGFhGVk&_nc_oc=AdlJuZ9OK2nWrCivRh8u60a5JKkQASzuCFu2fuGJbNrfVVacR7NtDLHKY4DlB6HhmMs&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AffjywIFYhTeZ6JsazwcKQgHR85329vtVGIWx3BL-n97dQ&oe=68E9277E"
//             alt="Insta 4"
//             className="w-full h-[470px]  object-cover rounded"
//           />

//           {/* Row 2 */}
//           <img
//             src="https://scontent.cdninstagram.com/v/t51.71878-15/541592724_1677201112945009_8782053107809005114_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=HUudWE1VQZMQ7kNvwFtz4jW&_nc_oc=Adl9wSQOJvcFEeUDIAvOlXMckmz58mpwVVsrlhgRI0NqYLTmDBFGSTbZouh3Gtg51yk&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AffphebrZ8xxl3CLeMXjfc47GSYFmxPE5XGo0I7emz0t8w&oe=68E92BEC"
//             alt="Insta 5"
//             className="w-full h-[470px]  object-cover rounded"
//           />
//           <img
//             src="https://scontent.cdninstagram.com/v/t51.71878-15/528650491_1111191737604479_1069451408023563447_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=109&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=D-AeS-yRRXoQ7kNvwHbyOmM&_nc_oc=AdnzTIqOVOGezw1kyT3rs1i497HRlSoDNw93J0NiXXqDrXkNxF7IS93M6u6noZKaF6I&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AfcnqkOp9W35jWNCbXpcsF-GHRgBeVlPyLUYyo3gNRZSiw&oe=68E92EFF"
//             alt="Insta 6"
//             className="w-full h-[470px]  object-cover rounded"
//           />
//           <img
//             src="https://cdn.shopify.com/s/files/1/0735/0966/7136/files/chikankari_mulmul_kurta_953.jpg"
//             alt="Insta 7"
//             className="w-full h-[470px]  object-cover rounded"
//           />
//           <img
//             src="https://scontent.cdninstagram.com/v/t51.71878-15/524814199_2784828578377842_2017619133088426729_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=Pf1JS3k8AXkQ7kNvwElnNG8&_nc_oc=AdmBVIGeEkfVV-B-ADo9uH8znI-vyC_8cxq952MJXnywqf3ZO4tVD7cZUHLMw_F6o68&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AffZMRMP6Xph5oErc-6REgZ3LatJUmpVBE7j5oxTxOmmDw&oe=68E93490"
//             alt="Insta 8"
//             className="w-full h-[470px]  object-cover rounded"
//           />
//         </div>
//       </div>
//     </div>

//     {/* fooder */}
//     <div className=" h-full w-full">
//          <footer className="bg-[#17595f] text-gray-700 py-10 px-6 md:px-16">
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//                   {/* Column 1 - Logo & Social Icons */}
//                   <div className="flex flex-col items-start md:items-center">
//                     {/* Logo */}
//                     <img
//                       src="https://lucknowichikan.com/cdn/shop/files/image_1.png?v=1718821398&width=540"
//                       alt="Logo"
//                       className="w-36 md:w-40 mb-4 object-contain"
//                     />
        
//                     {/* Social Icons */}
//                     <div className="flex gap-4 text-2xl md:text-3xl">
//                       <a
//                         href="#"
//                         className="flex items-center justify-center w-10 h-10 bg-white text-[#17595f] rounded-full hover:bg-[#17595f] hover:text-white transition"
//                       >
//                         <FaInstagram />
//                       </a>
//                       <a
//                         href="#"
//                         className="flex items-center justify-center w-10 h-10 bg-white text-[#17595f] rounded-full hover:bg-[#17595f] hover:text-white transition"
//                       >
//                         <FaFacebook />
//                       </a>
//                     </div>
//                   </div>
        
//                   {/* Column 2 - Links */}
//                   <div className="flex flex-col space-y-2 text-sm">
//                     <h3 className="text-base text-white font-semibold mb-2">Quick Links</h3>
//                     <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
//                       {[
//                         "About Us",
//                         "Contact Us",
//                         "News",
//                         "FAQs",
//                         "Our Story",
//                         "Size Chart",
//                         "Privacy Policy",
//                         "Terms & Conditions",
//                         "Shipping Policy",
//                         "Refund & Return Policy",
//                       ].map((item, i) => (
//                         <a key={i} href="#" className="text-white transition hover:underline">
//                           {item}
//                         </a>
//                       ))}
//                     </div>
//                   </div>
        
//                   {/* Column 3 - Newsletter */}
//                   <div className="text-sm flex flex-col">
//                     <h3 className="text-base text-white font-semibold mb-2">Newsletter</h3>
//                     <p className="mb-4 text-white">
//                       Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
//                     </p>
//                     <div className="flex flex-col sm:flex-row gap-3 w-full">
//                       <input
//                         type="email"
//                         placeholder="Enter your email"
//                         className="w-full sm:flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none text-black"
//                       />
//                       <button className="px-4 py-2 bg-white text-[#17595f] text-sm rounded-md hover:bg-[#13494d] hover:text-white transition w-full sm:w-auto">
//                         Sign Up
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </footer>
        
//               <div className="flex flex-col sm:flex-row items-center justify-between bg-white px-6 md:px-16 py-4 gap-4 sm:gap-0">
//                 {/* Left side - Copyright */}
//                 <p className="text-xs text-gray-500 text-center sm:text-left">
//                   © 2025 Lucknowi Chikan. Powered by Shopify
//                 </p>
        
//                 {/* Right side - Logos */}
//                 <div className="flex justify-center sm:justify-end gap-2">
//                   <img
//                     src="https://lucknowichikan.com/cdn/shop/files/image_13.png?v=1718824847"
//                     alt="Payment Logo"
//                     className="h-10 object-contain"
//                   />
//                 </div>
//               </div>
//     </div>
// </div>
//     </div>
//     </>
//   );
// };

// export default Detail_page;





import React, { useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { FaInstagram, FaFacebook } from "react-icons/fa";


const productsData = [
  {
    id: "gid://shopify/Product/9831881408832",
    title: "Haniya Mulmul Cotton Chikankari Set",
    vendor: "Lucknowi Chikan Store",
    availableForSale: true,
    onlineStoreUrl:
      "https://lucknowichikan.com/products/haniya-mulmul-cotton-chikankari-set-grey",
    price: 2799.00,
    compareAtPrice: 3499.00,
    colors: [
      { name: "Baby Pink", hex: "#2e0b5a", image: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_1683.jpg" },
      { name: "Lavender", hex: "#ff69ca", image: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_9796.jpg" },
      { name: "Yellow", hex: "#FFEB99", image: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_1662.jpg" },
      { name: "Maroon", hex: "#800000", image: "https://cdn.shopify.com/s/files/1/0735/0966/7136/files/IMG_72911.jpg" },
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
  },
];

const Card_Detail_page = () => {
  const product = productsData[0];
  const [activeIndex, setActiveIndex] = useState(null);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const saveAmount = product.compareAtPrice - product.price;

  return (
    <>
    <div className="w-full h-full ">
    <div className="w-full min-h-screen p-2 md:p-8 bg-gray-50">
  


  <div className="flex flex-col lg:flex-row gap-3 md:gap-6 lg:gap-5">
    {/* Left Section - Images */}
    <div className="w-full lg:w-1/2 flex flex-col md:flex-col md:flex md:px-40 lg:px-0   md:justify-center lg:flex-row-reverse gap-4 lg:gap-6">
      {/* Main Image */}
      <img
        src={selectedColor.image}
        alt={product.title}
        className="w-full h-[300px] sm:h-[400px]  md:w-99  md:justify-center md:h-[520px] lg:h-[690px] object-cover rounded"
      />

      {/* Thumbnails */}
      <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible mt-2 lg:mt-0">
        {product.colors.map((color) => (
          <img
            key={color.name}
            src={color.image}
            alt={color.name}
            className={`w-20 h-28 md:w-24 md:h-32 lg:w-32 lg:h-41.5 object-cover rounded cursor-pointer border-2 ${
              selectedColor.name === color.name
                ? "border-black"
                : "border-gray-300"
            }`}
            onClick={() => setSelectedColor(color)}
          />
        ))}
      </div>
    </div>

    {/* Right Section - Details */}
    <div className="w-full lg:w-1/2 flex flex-col gap-4 ">
      <p className="text-sm text-gray-500 mb-4">
    Home › <span className="font-semibold">{product.title}</span>
  </p>
      <h1 className="text-2xl md:text-3xl font-bold">{product.title}</h1>

      {/* Price */}
      <div className="flex items-center gap-4 text-lg md:text-xl">
        <p className="font-bold text-[#15575d]">₹{product.price}</p>
        {product.compareAtPrice && (
          <p className="line-through text-[#608b8e]">₹{product.compareAtPrice}</p>
        )}
        {saveAmount > 0 && (
          <p className="text-[#5dbd30] font-medium">Save ₹{saveAmount}</p>
        )}
      </div>

      {/* Color Selector */}
      <div className="flex items-center gap-2 flex-wrap mt-2">
        <strong>Color:</strong>
        {product.colors.map((color) => (
          <button
            key={color.name}
            onClick={() => setSelectedColor(color)}
            className={`flex items-center gap-1 px-2 py-1 border rounded ${
              selectedColor.name === color.name
                ? "border-black"
                : "border-gray-300"
            }`}
          >
            <span
              className="w-4 h-4 rounded-full border border-gray-400"
              style={{ backgroundColor: color.hex }}
            ></span>
            <span className="text-sm">{color.name}</span>
          </button>
        ))}
      </div>

      {/* Size Selector */}
      <div className="flex items-center gap-2 py-1 flex-wrap">
        <strong>Size:</strong>
        {product.sizes.map((size) => (
          <button
            key={size}
            onClick={() => setSelectedSize(size)}
            className={`px-3 py-1 border rounded text-sm ${
              selectedSize === size
                ? "bg-green-800 text-white border-green-800"
                : "border-gray-300"
            }`}
          >
            {size}
          </button>
        ))}
        <a href="#" className="ml-auto text-sm text-green-800 underline">
          Size Chart
        </a>
      </div>

      {/* Quantity */}
      <div className="flex items-center gap-4 mt-2">
        <strong>Quantity:</strong>
        <div className="flex items-center border rounded w-max">
          <button
            className="px-3 py-1"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
          >
            -
          </button>
          <span className="px-4">{quantity}</span>
          <button className="px-3 py-1" onClick={() => setQuantity(quantity + 1)}>
            +
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 mt-4">
        <button className="w-full bg-[#00484f] text-white py-3 rounded hover:bg-white hover:text-[#00484f] border border-[#00484f]">
          Add To Cart
        </button>
        <button className="w-full bg-[#00484f] text-white py-3 rounded hover:bg-white hover:text-[#00484f] border border-[#00484f]">
          Buy It Now
        </button>
      </div>

      {/* Accordion Info */}
      <div className="mt-6 flex flex-col gap-3">
        {[
          { title: "Product Details", content: `Fabric: Mulmul cotton\nLength: Top - 46 Inches\nBottom (Afghani Pant) - 39 Inches\nDupatta - 2.5 m\nStyle: Kurta Set\nEmbroidery: Lucknowi Hand Embroidery Work\nIn Bag: Kurta, Pant and Dupatta Only` },
          { title: "Shipping & Delivery", content: `Orders are dispatched within 2-4 business days of the customer placing the order.\nDelivery of the product is estimated to take 6-10 business days normally.` },
          { title: "More Information / Trivia", content: `Chikankari is an Art of delicate handwork of Lucknow. It is a handcrafted process where the wooden blocks are manually carved in various designs, and the natural stew for printing is prepared, and printed on the cloth. The chikankari craftsmen then use ten ary of the needlecraft embroidery, and perform the needlework artistically. There are 32 stitches of chikankari broadly classified into Raised stitch, Embossed and Flat stitch.` },
        ].map((item, idx) => (
          <div key={idx}>
            <div
              className="flex justify-between items-center cursor-pointer border-b px-4 py-2 hover:bg-gray-100 text-lg font-medium"
              onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
            >
              <span className="text-[#15575d]">{item.title}</span>
              <IoIosArrowForward className={`text-orange-500 transition-transform ${activeIndex === idx ? "rotate-90" : ""}`} />
            </div>
            {activeIndex === idx && (
              <div className="pl-4 text-gray-900 whitespace-pre-line text-sm md:text-base">
                {item.content}
              </div>
            )}
          </div>
        ))}

        {/* Ask a Question */}
        <div>
          <div
            className="flex justify-between items-center cursor-pointer border-b px-4 py-2 hover:bg-gray-100 text-lg font-medium"
            onClick={() => setActiveIndex(activeIndex === 3 ? null : 3)}
          >
            <span className="text-[#15575d]">Ask a Question</span>
            <IoIosArrowForward className={`text-orange-500 transition-transform ${activeIndex === 3 ? "rotate-90" : ""}`} />
          </div>
          {activeIndex === 3 && (
            <div className="pl-4 mt-2 flex flex-col gap-3 text-sm md:text-base">
              <label>Name</label>
              <input type="text" placeholder="Name" className="border p-2 rounded w-full" />
              <label>Email</label>
              <input type="email" placeholder="Email" className="border p-2 rounded w-full" />
              <label>Message</label>
              <textarea placeholder="Message" className="border p-2 rounded w-full" rows={4}></textarea>
              <button className="bg-orange-500 text-white px-6 py-2 w-max rounded hover:bg-orange-600">
                Send
              </button>
              <p className="text-xs text-gray-800">
                This site is protected by hCaptcha and the hCaptcha Privacy Policy and Terms of Service apply.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
</div>



{/* RECENTLY VIEWED */}

   <div className="w-full px-4 sm:px-6 lg:px-5 py-4">

 

{/* RECENTLY VIEWED */}
  
<div className="w-full px-4 sm:px-6 lg:px-4 py-5">
  <div className="text-center mb-8">
    <h2 className="text-2xl font-bold text-[#17595f]">RECENTLY VIEWED</h2>
    <p className="text-xs text-[#17595f] py-2 mt-1">
      NEW SEASON, NEW STYLES: EXPLORE OUR LATEST CHIKANKARI COLLECTION
    </p>
    <p className="text-sm text-[#17595f] mt-1 cursor-pointer hover:underline">
      VIEW ALL
    </p>
  </div>

  {/* Cards */}
  <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {/* Card 1 */}
    <div className="bg-white shadow-md rounded p-4 text-center hover:shadow-lg transition">
      <img
        src="https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_cotton_chikankari_kurti_405.jpg"
        alt="Product 1"
        className="w-full h-96 object-cover rounded"
      />
      <h3 className="mt-3 text-sm font-semibold text-[#17595f]">
        Haniya Mulmul Cotton Chikankari Set
      </h3>
      <div className="flex justify-center gap-2 py-2 text-xs mt-2">
        <p className="line-through text-[#17595f]">Rs. 3,499.00</p>
        <p className="text-[#17595f] font-bold">Rs. 2,799.00</p>
      </div>
    </div>

    {/* Card 2 */}
    <div className="bg-white shadow-md rounded p-4 text-center hover:shadow-lg transition">
      <img
        src="https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_kurtis_online.jpg"
        alt="Product 2"
        className="w-full h-96 object-cover rounded"
      />
      <h3 className="mt-3 text-sm font-semibold text-[#17595f]">
        Haniya Mulmul Cotton Chikankari Set
      </h3>
      <div className="flex justify-center gap-2 py-2 text-xs mt-2">
        <p className="line-through text-[#17595f]">Rs. 2,999.00</p>
        <p className="text-[#17595f] font-bold">Rs. 2,599.00</p>
      </div>
    </div>

    {/* Card 3 */}
    <div className="bg-white shadow-md rounded p-4 text-center hover:shadow-lg transition">
      <img
        src="https://cdn.shopify.com/s/files/1/0735/0966/7136/files/chikankari_mulmul_kurta_482.jpg"
        alt="Product 3"
        className="w-full h-96 object-cover rounded"
      />
      <h3 className="mt-3 text-sm font-semibold text-[#17595f]">
        Haniya Mulmul Cotton Chikankari Set
      </h3>
      <div className="flex justify-center gap-2 py-2 text-xs mt-2">
        <p className="line-through text-[#17595f]">Rs. 2,999.00</p>
        <p className="text-[#17595f] font-bold">Rs. 2,599.00</p>
      </div>
    </div>

    {/* Card 4 */}
    <div className="bg-white shadow-md rounded p-4 text-center hover:shadow-lg transition">
      <img
        src="https://cdn.shopify.com/s/files/1/0735/0966/7136/files/mulmul_cotton_kurtis_41.jpg"
        alt="Product 4"
        className="w-full h-96 object-cover rounded"
      />
      <h3 className="mt-3 text-sm font-semibold text-[#17595f]">
        Haniya Mulmul Cotton Chikankari Set
      </h3>
      <div className="flex justify-center gap-2 py-2 text-xs mt-2">
        <p className="line-through text-[#17595f]">Rs. 2,999.00</p>
        <p className="text-[#17595f] font-bold">Rs. 2,599.00</p>
      </div>
    </div>
  </div>
</div>



{/* INSTA */}
<div className="w-full px-6 py-2">
  <div className="text-center mb-8">
    {/* Header */}
    <div className="flex items-center justify-center gap-2">
      <h2 className="text-xl md:text-2xl font-semibold text-[#17595f] leading-none">
        Love from
      </h2>
      <img
        src="https://lucknowichikan.com/cdn/shop/files/Frame_1.png?v=1718829217"
        alt="Love from"
        className="h-6 md:h-8 w-auto"
      />
      <span className="text-xl md:text-2xl font-semibold text-[#17595f] leading-none">
        insta
      </span>
    </div>

    {/* Subtitle */}
    <p className="flex py-5 mt-1 justify-center">
      <span className="text-xs text-[#17595f]">shop looks featured on </span>
      <span className="text-xs text-[#031516] ml-1">@lucknowichikan</span>
    </p>

    {/* Images Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
      <img
        src="https://scontent.cdninstagram.com/v/t51.71878-15/557423281_1999008787515611_9217699051322959087_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=b-AG3JgVXZcQ7kNvwFZEiFk&_nc_oc=Adn_aQXbkWDPYcYZA3aUSksil0YrVvU-sfSdHQnxJM7iVAJKB1cxndo823tOWMLkXYY&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_Afeto1oJc1uRY9AEtttMUrB9Oq3fQVst1Vpmuw_TrjnxxQ&oe=68E92143"
        alt="Insta 1"
        className="w-full h-[470px] object-cover rounded"
      />
      <img
        src="https://scontent.cdninstagram.com/v/t51.71878-15/544110826_24468122216182710_911134513046440514_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=104&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=Jgy0CwCa1psQ7kNvwGJ1PRF&_nc_oc=Adm5o4Nzmn9c_AOA_lC_fzGcaPXGgJEH4fBJE5ONjrTC6beOXRA2NbhuDcVz380JjDg&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AfeQE55VXOx4WRzR9pvF4HERePTsbU_H_aqhq83TglRDRA&oe=68E90942"
        alt="Insta 2"
        className="w-full h-[470px] object-cover rounded"
      />
      <img
        src="https://scontent.cdninstagram.com/v/t51.82787-15/544150563_17980021973870473_8765939302187829712_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=ZF3cF3GBKbgQ7kNvwE-inQT&_nc_oc=Adkv7JGWFQtnlmfqrtXCsxEjWh8xPEpMEtLgoSo-sflhivN-WFnp3ookQOz-VsddJi4&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AfeRSEtc8aa_2TlW3eD8pNTD0K5sC4L9hRUBBw6xSf2qhg&oe=68E92EE6"
        alt="Insta 3"
        className="w-full h-[470px] object-cover rounded"
      />
      <img
        src="https://scontent.cdninstagram.com/v/t51.71878-15/540534842_653220941168184_152704978832181405_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=AOwW3dvJIjQQ7kNvwGFhGVk&_nc_oc=AdlJuZ9OK2nWrCivRh8u60a5JKkQASzuCFu2fuGJbNrfVVacR7NtDLHKY4DlB6HhmMs&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AffjywIFYhTeZ6JsazwcKQgHR85329vtVGIWx3BL-n97dQ&oe=68E9277E"
        alt="Insta 4"
        className="w-full h-[470px] object-cover rounded"
      />

      <img
        src="https://scontent.cdninstagram.com/v/t51.71878-15/541592724_1677201112945009_8782053107809005114_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=HUudWE1VQZMQ7kNvwFtz4jW&_nc_oc=Adl9wSQOJvcFEeUDIAvOlXMckmz58mpwVVsrlhgRI0NqYLTmDBFGSTbZouh3Gtg51yk&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AffphebrZ8xxl3CLeMXjfc47GSYFmxPE5XGo0I7emz0t8w&oe=68E92BEC"
        alt="Insta 5"
        className="w-full h-[470px] object-cover rounded"
      />
      <img
        src="https://scontent.cdninstagram.com/v/t51.71878-15/528650491_1111191737604479_1069451408023563447_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=109&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=D-AeS-yRRXoQ7kNvwHbyOmM&_nc_oc=AdnzTIqOVOGezw1kyT3rs1i497HRlSoDNw93J0NiXXqDrXkNxF7IS93M6u6noZKaF6I&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AfcnqkOp9W35jWNCbXpcsF-GHRgBeVlPyLUYyo3gNRZSiw&oe=68E92EFF"
        alt="Insta 6"
        className="w-full h-[470px] object-cover rounded"
      />
      <img
        src="https://cdn.shopify.com/s/files/1/0735/0966/7136/files/chikankari_mulmul_kurta_953.jpg"
        alt="Insta 7"
        className="w-full h-[470px] object-cover rounded"
      />
      <img
        src="https://scontent.cdninstagram.com/v/t51.71878-15/524814199_2784828578377842_2017619133088426729_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=Pf1JS3k8AXkQ7kNvwElnNG8&_nc_oc=AdmBVIGeEkfVV-B-ADo9uH8znI-vyC_8cxq952MJXnywqf3ZO4tVD7cZUHLMw_F6o68&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AffZMRMP6Xph5oErc-6REgZ3LatJUmpVBE7j5oxTxOmmDw&oe=68E93490"
        alt="Insta 8"
        className="w-full h-[470px] object-cover rounded"
      />
    </div>
  </div>
</div>

    {/* fooder */}
   <div className="h-full w-full">
  <footer className="bg-[#17595f] text-gray-700 py-10 px-6 md:px-16">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      {/* Column 1 - Logo & Social Icons */}
      <div className="flex flex-col items-center md:items-start">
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
        <h3 className="text-base text-white font-semibold mb-2 text-center md:text-left">
          Quick Links
        </h3>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-1 text-center md:text-left">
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
      <div className="text-sm flex flex-col items-center md:items-start">
        <h3 className="text-base text-white font-semibold mb-2 text-center md:text-left">
          Newsletter
        </h3>
        <p className="mb-4 text-white text-center md:text-left">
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

  {/* Bottom Bar */}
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

</div>
    </div>
    </>
  );
};

export default Card_Detail_page;
