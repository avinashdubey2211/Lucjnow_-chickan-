// import React from "react";

// const HeroBanner = () => {
//   return (
//     <div
//       className="relative w-full px-3 h-130 bg-center bg-cover"
//       style={{
//         backgroundImage:
//           "url('https://lucknowichikan.com/cdn/shop/files/New_Arrival-1.png?v=1749815615&width=1920')",
//       }}
//     >
//       {/* Optional: overlay if you want dark shade */}
//       {/* <div className="absolute inset-0 bg-black opacity-30"></div> */}
//     </div>
//   );
// };

// export default HeroBanner;
import React from "react";
import { useNavigate } from "react-router-dom";

const HeroBanner = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/detail_page"); // navigate to your detail page
  };

  return (
    <div
      onClick={handleClick} // make the banner clickable
      className="relative w-full px-3 h-[520px] bg-center bg-cover cursor-pointer"
      style={{
        backgroundImage:
          "url('https://lucknowichikan.com/cdn/shop/files/New_Arrival-1.png?v=1749815615&width=1920')",
      }}
    >
      {/* Optional: overlay if you want dark shade */}
      {/* <div className="absolute inset-0 bg-black opacity-30"></div> */}
    </div>
  );
};

export default HeroBanner;
