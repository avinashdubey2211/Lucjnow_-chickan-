// import React from 'react'

// const Insta = () => {
//   return (
//    <>
//         <div className="w-full px-6 py-5   ">

//    <div className="text-center mb-8">
// <div className="flex items-center justify-center gap-2">
//   <h2 className="text-xl md:text-2xl font-semibold text-[#17595f] leading-none">
//     Love from
//   </h2>
//   <img
//     src="https://lucknowichikan.com/cdn/shop/files/Frame_1.png?v=1718829217"
//     alt="Love from"
//     className="h-6 md:h-8 w-auto"
//   />
//   <span className="text-xl md:text-2xl font-semibold text-[#17595f] leading-none">
//     insta
//   </span>
// </div>
//         <p className="  flex py-5 mt-1   justify-center">
//           <span className='text-xs text-[#17595f]'>shop looks featured on </span>
//           <span className='text-xs text-[#031516]'> @lucknowichikan</span>
//         </p>
       
//       </div>

//         </div>

//    </>
//   )
// }

// export default Insta
import React from "react";

const Insta = () => {
  return (
    <div className="w-full px-6 py-5">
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
          {/* Row 1 */}
          <img
            src="https://scontent.cdninstagram.com/v/t51.71878-15/557423281_1999008787515611_9217699051322959087_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=b-AG3JgVXZcQ7kNvwFZEiFk&_nc_oc=Adn_aQXbkWDPYcYZA3aUSksil0YrVvU-sfSdHQnxJM7iVAJKB1cxndo823tOWMLkXYY&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_Afeto1oJc1uRY9AEtttMUrB9Oq3fQVst1Vpmuw_TrjnxxQ&oe=68E92143"
            alt="Insta 1"
            className="w-full h-[470px] object-cover rounded"
          />
          <img
            src="https://scontent.cdninstagram.com/v/t51.71878-15/544110826_24468122216182710_911134513046440514_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=104&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=Jgy0CwCa1psQ7kNvwGJ1PRF&_nc_oc=Adm5o4Nzmn9c_AOA_lC_fzGcaPXGgJEH4fBJE5ONjrTC6beOXRA2NbhuDcVz380JjDg&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AfeQE55VXOx4WRzR9pvF4HERePTsbU_H_aqhq83TglRDRA&oe=68E90942"
            alt="Insta 2"
            className="w-full h-[470px]  object-cover rounded"
          />
          <img
            src="https://scontent.cdninstagram.com/v/t51.82787-15/544150563_17980021973870473_8765939302187829712_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=ZF3cF3GBKbgQ7kNvwE-inQT&_nc_oc=Adkv7JGWFQtnlmfqrtXCsxEjWh8xPEpMEtLgoSo-sflhivN-WFnp3ookQOz-VsddJi4&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AfeRSEtc8aa_2TlW3eD8pNTD0K5sC4L9hRUBBw6xSf2qhg&oe=68E92EE6"
            alt="Insta 3"
            className="w-full h-[470px]  object-cover rounded"
          />
          <img
            src="https://scontent.cdninstagram.com/v/t51.71878-15/540534842_653220941168184_152704978832181405_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=AOwW3dvJIjQQ7kNvwGFhGVk&_nc_oc=AdlJuZ9OK2nWrCivRh8u60a5JKkQASzuCFu2fuGJbNrfVVacR7NtDLHKY4DlB6HhmMs&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AffjywIFYhTeZ6JsazwcKQgHR85329vtVGIWx3BL-n97dQ&oe=68E9277E"
            alt="Insta 4"
            className="w-full h-[470px]  object-cover rounded"
          />

          {/* Row 2 */}
          <img
            src="https://scontent.cdninstagram.com/v/t51.71878-15/541592724_1677201112945009_8782053107809005114_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=HUudWE1VQZMQ7kNvwFtz4jW&_nc_oc=Adl9wSQOJvcFEeUDIAvOlXMckmz58mpwVVsrlhgRI0NqYLTmDBFGSTbZouh3Gtg51yk&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AffphebrZ8xxl3CLeMXjfc47GSYFmxPE5XGo0I7emz0t8w&oe=68E92BEC"
            alt="Insta 5"
            className="w-full h-[470px]  object-cover rounded"
          />
          <img
            src="https://scontent.cdninstagram.com/v/t51.71878-15/528650491_1111191737604479_1069451408023563447_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=109&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=D-AeS-yRRXoQ7kNvwHbyOmM&_nc_oc=AdnzTIqOVOGezw1kyT3rs1i497HRlSoDNw93J0NiXXqDrXkNxF7IS93M6u6noZKaF6I&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AfcnqkOp9W35jWNCbXpcsF-GHRgBeVlPyLUYyo3gNRZSiw&oe=68E92EFF"
            alt="Insta 6"
            className="w-full h-[470px]  object-cover rounded"
          />
          <img
            src="https://cdn.shopify.com/s/files/1/0735/0966/7136/files/chikankari_mulmul_kurta_953.jpg"
            alt="Insta 7"
            className="w-full h-[470px]  object-cover rounded"
          />
          <img
            src="https://scontent.cdninstagram.com/v/t51.71878-15/524814199_2784828578377842_2017619133088426729_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ccb=1-7&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=Pf1JS3k8AXkQ7kNvwElnNG8&_nc_oc=AdmBVIGeEkfVV-B-ADo9uH8znI-vyC_8cxq952MJXnywqf3ZO4tVD7cZUHLMw_F6o68&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=_qI5IYEcdbJOWZDuGKJtdA&oh=00_AffZMRMP6Xph5oErc-6REgZ3LatJUmpVBE7j5oxTxOmmDw&oe=68E93490"
            alt="Insta 8"
            className="w-full h-[470px]  object-cover rounded"
          />
        </div>
      </div>
    </div>
  );
};

export default Insta;
