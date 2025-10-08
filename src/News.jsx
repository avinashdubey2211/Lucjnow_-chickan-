// import React, { useState } from "react";
// import { FaInstagram, FaFacebook } from "react-icons/fa";


// const baseArticles=[]
// // Repeat baseArticles to make 42 cards
// const articles = Array.from({ length: 42 }, (_, i) => {
//   const base = baseArticles[i % baseArticles.length];
//   return {
//     ...base,
//     title: `${base.title} #${i + 1}`,
//     date: `Oct ${3 + (i % 7)}, 2025`,
//   };
// });


// const ITEMS_PER_PAGE = 21; // 7 lines x 3 cards

// const News = () => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const totalPages = Math.ceil(articles.length / ITEMS_PER_PAGE);

//   const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
//   const currentItems = articles.slice(startIndex, startIndex + ITEMS_PER_PAGE);

//   return (
//     <>
//     <div className="w-full min-h-screen bg-white">
//       <div className="text-center text-xs sm:text-sm md:text-base text-gray-600 py-2">
//         Home › News
//       </div>

//       <div className="w-full h-16 flex items-center justify-center bg-[#fef9f3] text-xl sm:text-2xl md:text-3xl font-semibold text-black">
//         News
//       </div>

//       <div className="max-w-6xl mx-auto px-4 py-8">
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//           {currentItems.map((item, idx) => (
//             <div key={idx} className="text-center">
//               <img
//                 src={item.img}
//                 alt={item.title}
//                 className="w-full h-60 object-cover rounded"
//               />
//               <h3 className="mt-2 font-semibold">{item.title}</h3>
//               <p className="text-sm text-gray-500">{item.date}</p>
//               <p className="text-gray-600 text-sm">{item.description}</p>
//             </div>
//           ))}
//         </div>

//         <div className="flex justify-center gap-3 mt-6">
//           {Array.from({ length: totalPages }, (_, i) => (
//             <button
//               key={i}
//               onClick={() => setCurrentPage(i + 1)}
//               className={`px-3 py-1 rounded border ${
//                 currentPage === i + 1
//                   ? "bg-gray-800 text-white"
//                   : "bg-white text-gray-800"
//               }`}
//             >
//               {i + 1}
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
      
//     </>
//   );
// };


// export default News;
import React, { useState, useEffect } from "react";
import { FaInstagram, FaFacebook } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


import AOS from "aos";
import "aos/dist/aos.css";


const baseArticles = [
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/Lucknowi_Chikankari_kurti_1_e5b9f902-711d-4887-a701-e87cd1a74f54.jpg?v=1759473111&width=540",
    title: "Lucknowi Chikankari Kurti",
    date: "Oct 03, 2025",
    description: "How to Pair a Lucknowi Chikankari Kurti With Modern Accessories",
        path: "/news_detail",

  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/Lucknowi_Chikankari_2_2886376c-17a3-4985-ae4b-653e28966e2c.jpg?v=1758783871&width=540",
    title: "Chikankari Summer Kurti",
    date: "Oct 04, 2025",
    description: "Pairing Tips for Summer Collection",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/Top_5_Tips_for_Buying_Authentic_Lucknowi_Chikankari_Online_9a7e7fe2-3fe7-4a0d-bfe7-2c6ea07da5a6.jpg?v=1758692914&width=540",
    title: "Elegant Chikankari Kurti",
    date: "Oct 05, 2025",
    description: "Accessorize Elegantly for Parties",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/chikankarisuit_ca3705cc-d8c9-4fee-a6e8-8dffa89f4c92.jpg?v=1758623131&width=540",
    title: "Festive Chikankari Kurti",
    date: "Oct 06, 2025",
    description: "Festive Wear Ideas",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/buyhearingaid_6b3ac9aa-45c4-449e-9d38-56d5ac726f50.jpg?v=1758623283&width=540",
    title: "Casual Chikankari Kurti",
    date: "Oct 07, 2025",
    description: "Everyday Casual Look",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/109_24c01032-9d30-4774-b205-0a86a81eddb3.jpg?v=1758623175&width=540",
    title: "Modern Chikankari Kurti",
    date: "Oct 08, 2025",
    description: "Blend Tradition with Modernity",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/Georgette_Anarkali_Kurti_c6a66eae-314a-44e4-9f46-de14eb34940a.jpg?v=1758623610&width=540",
    title: "Designer Chikankari Kurti",
    date: "Oct 09, 2025",
    description: "Designer Collection Showcase",
        path: "/news_detail",
  },
    {
    img: "https://lucknowichikan.com/cdn/shop/articles/Why_Chanderi_Silk_Kurti_Continues_to_Rule_Indian_Occasionwear_Fashion_05f14e5a-ba15-47c1-9c3c-788e03f529fc.jpg?v=1758623924&width=540",
    title: "Lucknowi Chikankari Kurti",
    date: "Oct 03, 2025",
    description: "How to Pair a Lucknowi Chikankari Kurti With Modern Accessories",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/Why_Fashion_Experts_Recommend_Chikankari_Mulmul_Kurtis_This_Season_8e41e835-7717-406f-b74e-9d2077d07e5f.jpg?v=1758623694&width=540",
    title: "Chikankari Summer Kurti",
    date: "Oct 04, 2025",
    description: "Pairing Tips for Summer Collection",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/How_the_Lucknowi_Chikankari_Dress_6c679790-4c98-43ae-99ca-667455dd462f.jpg?v=1758624099&width=540",
    title: "Elegant Chikankari Kurti",
    date: "Oct 05, 2025",
    description: "Accessorize Elegantly for Parties",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/crepe_1efd5f06-1799-4230-9dde-49bb55374f07.jpg?v=1758624282&width=540",
    title: "Festive Chikankari Kurti",
    date: "Oct 06, 2025",
    description: "Festive Wear Ideas",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/From_Heritage_to_High_Fashion_The_Timeless_Beauty_of_Kota_Doria_Kurtis_8e08bbbe-9d98-4968-8ded-1b27a7b3d7aa.jpg?v=1752823046&width=540",
    title: "Casual Chikankari Kurti",
    date: "Oct 07, 2025",
    description: "Everyday Casual Look",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/rayon_1_6102a79c-7641-4e6c-b440-a541a3a8ffc2.jpg?v=1752219661&width=540",
    title: "Modern Chikankari Kurti",
    date: "Oct 08, 2025",
    description: "Blend Tradition with Modernity",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/Rayon_Fabric_Online_Shopping_Where_Style_Meets_Comfort_0a5e855a-0c88-4a09-89ad-d8ceb1adf7d1.jpg?v=1751531085&width=540",
    title: "Designer Chikankari Kurti",
    date: "Oct 09, 2025",
    description: "Designer Collection Showcase",
        path: "/news_detail",
  },
    {
    img: "https://lucknowichikan.com/cdn/shop/articles/Chanderi_Silk_b083f738-7652-42eb-a11a-7a3bc5460b6b.jpg?v=1750918081&width=540",
    title: "Lucknowi Chikankari Kurti",
    date: "Oct 03, 2025",
    description: "How to Pair a Lucknowi Chikankari Kurti With Modern Accessories",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/suits_1cfbd1ae-54fb-40f0-9f95-c82c1df96b2e.jpg?v=1750328582&width=540",
    title: "Chikankari Summer Kurti",
    date: "Oct 04, 2025",
    description: "Pairing Tips for Summer Collection",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/Georgette_Fabric_dae5d1d0-222b-423a-b610-ccb41fd4aa66.jpg?v=1749903767&width=540",
    title: "Elegant Chikankari Kurti",
    date: "Oct 05, 2025",
    description: "Accessorize Elegantly for Parties",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/cord_set_a4b1fed0-0ac5-4ad3-b482-b630ea633f68.jpg?v=1749903923&width=540",
    title: "Festive Chikankari Kurti",
    date: "Oct 06, 2025",
    description: "Festive Wear Ideas",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/Lucknowi_Chikan_Sarees_3a3bad7f-f47a-4576-b243-23f948146bb1.jpg?v=1758623522&width=540",
    title: "Casual Chikankari Kurti",
    date: "Oct 07, 2025",
    description: "Everyday Casual Look",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/Lucknowi_chicken_store_image.jpg?v=1747897139&width=540",
    title: "Modern Chikankari Kurti",
    date: "Oct 08, 2025",
    description: "Blend Tradition with Modernity",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/lucknowi_chickenkari_suits_c0f48ffc-36c8-499c-951c-2d3cdbaa7023.jpg?v=1752056025&width=540",
    title: "Designer Chikankari Kurti",
    date: "Oct 09, 2025",
    description: "Designer Collection Showcase",
        path: "/news_detail",
  },
    {
    img: "https://lucknowichikan.com/cdn/shop/articles/lucknowi_-_chikan.png?v=1746790104&width=540",
    title: "Lucknowi Chikankari Kurti",
    date: "Oct 03, 2025",
    description: "How to Pair a Lucknowi Chikankari Kurti With Modern Accessories",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/kurtis_1_c5ed56ec-f982-465e-8903-2d4f7fe32043.jpg?v=1746010296&width=540",
    title: "Chikankari Summer Kurti",
    date: "Oct 04, 2025",
    description: "Pairing Tips for Summer Collection",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/latest_sleeves.jpg?v=1720611045&width=540",
    title: "Elegant Chikankari Kurti",
    date: "Oct 05, 2025",
    description: "Accessorize Elegantly for Parties",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/Screenshot_4.png?v=1719922205&width=540",
    title: "Festive Chikankari Kurti",
    date: "Oct 06, 2025",
    description: "Festive Wear Ideas",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/Screenshot_5.png?v=1719921357&width=540",
    title: "Casual Chikankari Kurti",
    date: "Oct 07, 2025",
    description: "Everyday Casual Look",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/Screenshot_2.png?v=1719867338&width=540",
    title: "Modern Chikankari Kurti",
    date: "Oct 08, 2025",
    description: "Blend Tradition with Modernity",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/lc.png?v=1719922303&width=540",
    title: "Designer Chikankari Kurti",
    date: "Oct 09, 2025",
    description: "Designer Collection Showcase",
        path: "/news_detail",
  },
    {
    img: "https://lucknowichikan.com/cdn/shop/articles/first_blog.jpg?v=1720009931&width=540",
    title: "Lucknowi Chikankari Kurti",
    date: "Oct 03, 2025",
    description: "How to Pair a Lucknowi Chikankari Kurti With Modern Accessories",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/second_blog.jpg?v=1720010243&width=540",
    title: "Chikankari Summer Kurti",
    date: "Oct 04, 2025",
    description: "Pairing Tips for Summer Collection",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/third_blog.jpg?v=1720010417&width=540",
    title: "Elegant Chikankari Kurti",
    date: "Oct 05, 2025",
    description: "Accessorize Elegantly for Parties",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/fourth_blog.jpg?v=1720010495&width=540",
    title: "Festive Chikankari Kurti",
    date: "Oct 06, 2025",
    description: "Festive Wear Ideas",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/fourth_blog.jpg?v=1720010495&width=540",
    title: "Casual Chikankari Kurti",
    date: "Oct 07, 2025",
    description: "Everyday Casual Look",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/fifth_blog.jpg?v=1720010673&width=540",
    title: "Modern Chikankari Kurti",
    date: "Oct 08, 2025",
    description: "Blend Tradition with Modernity",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/first_blog.jpg?v=1720009931&width=540",
    title: "Designer Chikankari Kurti",
    date: "Oct 09, 2025",
    description: "Designer Collection Showcase",
        path: "/news_detail",
  },
    {
    img: "https://lucknowichikan.com/cdn/shop/articles/Lucknowi_Chikankari_kurti_1_e5b9f902-711d-4887-a701-e87cd1a74f54.jpg?v=1759473111&width=540",
    title: "Lucknowi Chikankari Kurti",
    date: "Oct 03, 2025",
    description: "How to Pair a Lucknowi Chikankari Kurti With Modern Accessories",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/third_blog.jpg?v=1720010417&width=540",
    title: "Chikankari Summer Kurti",
    date: "Oct 04, 2025",
    description: "Pairing Tips for Summer Collection",
        path: "/news_detail",
  },
  {
    img: "https://lucknowichikan.com/cdn/shop/articles/rayon_1_6102a79c-7641-4e6c-b440-a541a3a8ffc2.jpg?v=1752219661&width=540",
    title: "Elegant Chikankari Kurti",
    date: "Oct 05, 2025",
    description: "Accessorize Elegantly for Parties",
        path: "/news_detail",
  },

];

// Create 42 cards
const articles = Array.from({ length: 42 }, (_, i) => {
  const base = baseArticles[i % baseArticles.length];
  return {
    ...base,
    title: `${base.title} #${i + 1}`,
    date: `Oct ${3 + (i % 7)}, 2025`,
  };
});

const ITEMS_PER_PAGE = 21; // 7 lines x 3 cards

const News = () => {
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
  }, []);

  const totalPages = Math.ceil(articles.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = articles.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const navigate = useNavigate();
  return (
    <>
    <div className="w-full min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="text-center text-xs sm:text-sm md:text-base text-gray-600 py-2">
        Home › News
      </div>

      {/* Page Title */}
      <div className="w-full h-16 flex items-center justify-center bg-[#fef9f3] text-xl sm:text-2xl md:text-3xl font-semibold text-black">
        News
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {currentItems.map((item, idx) => (
            <div
              key={idx}
              className="text-center"
              data-aos={idx % 2 === 0 ? "fade-up" : "fade-down"}
onClick={() => navigate(item.path)}

            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-60 object-cover rounded shadow-lg"
              />
              <h3 className="mt-2 font-semibold">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.date}</p>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-3 mt-6 flex-wrap">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded border ${
                currentPage === i + 1
                  ? "bg-gray-800 text-white"
                  : "bg-white text-gray-800"
              }`}
            >
              {i + 1}
            </button>
          ))}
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
    </>
  );
};

export default News;
