// // import React, { useState } from "react";
// // import { FaRegUser, FaHeart, FaShoppingBag } from "react-icons/fa";

// // const Navbar = () => {
// //   const [showCurrency, setShowCurrency] = useState(false);

// //   const currencies = [
// //     { code: "INR", name: "India", flag: "🇮🇳" },
// //     { code: "USD", name: "USA", flag: "🇺🇸" },
// //     { code: "EUR", name: "Europe", flag: "🇪🇺" },
// //     { code: "GBP", name: "UK", flag: "🇬🇧" },
// //     { code: "AUD", name: "Australia", flag: "🇦🇺" },
// //     { code: "CAD", name: "Canada", flag: "🇨🇦" },
// //     { code: "AED", name: "UAE", flag: "🇦🇪" },
// //     { code: "JPY", name: "Japan", flag: "🇯🇵" },
// //     { code: "SGD", name: "Singapore", flag: "🇸🇬" },
// //     { code: "CNY", name: "China", flag: "🇨🇳" },
// //   ];

// //   const [selected, setSelected] = useState(currencies[0]);

// //   return (
// //     <div className="w-full bg-white shadow">
// //       {/* Top Strip */}
// //       <div className="bg-[#00484f] text-white text-xs text-center py-2 tracking-wider">
// //         WORLDWIDE SHIPPING
// //       </div>

// //       {/* Main Navbar */}
// // <div className="sticky top-0 z-50 bg-white">
// //       <div className="px-6 py-2  flex items-center justify-between">
// //         {/* Left: Search Bar */}
// //         <div className="flex items-center w-1/4">
// //           <input
// //             type="text"
// //             placeholder="What you are looking for"
// //             className="w-full border rounded-lg text-[#00484f]  font-bold px-2 py-2 text-sm outline-none"
// //           />
// //         </div>

// //         {/* Center: Logo */}
// //         <div className="w-1/3 flex justify-center">
// //           <img
// //             src="https://lucknowichikan.com/cdn/shop/files/lcs-final.png?v=1703666197&width=220"
// //             alt="Logo"
// //             className="h-12"
// //           />
// //         </div>

// //         {/* Right: Currency + Icons */}
// //         <div className="w-1/3 flex justify-end items-center gap-4 relative">
// //           {/* Currency Selector */}
// //           <div
// //             className="border rounded-lg px-2 py-1 cursor-pointer flex items-center gap-2"
// //             onClick={() => setShowCurrency(!showCurrency)}
// //           >
// //             <span>{selected.flag}</span>
// //             <span className="text-sm">{selected.code}</span>
// //           </div>

// //           {/* Dropdown */}
// //           {showCurrency && (
// //             <div className="absolute top-12 right-20 bg-white shadow-lg border rounded-lg w-40 z-50">
// //               {currencies.map((c) => (
// //                 <div
// //                   key={c.code}
// //                   className="px-3 py-2 hover:bg-gray-100 flex items-center gap-2 cursor-pointer"
// //                   onClick={() => {
// //                     setSelected(c);
// //                     setShowCurrency(false);
// //                   }}
// //                 >
// //                   <span>{c.flag}</span>
// //                   <span className="text-sm">{c.name}</span>
// //                 </div>
// //               ))}
// //             </div>
// //           )}

// //           {/* Icons */}
// //           <FaRegUser className="text-xl cursor-pointer" />
// //           <FaHeart className="text-xl cursor-pointer" />
// //           <FaShoppingBag className="text-xl cursor-pointer" />
// //         </div>
// //       </div>

// //       {/* Bottom Row (Menu) */}
// //       <div className="border-t border-gray-200">
// //         <div className="flex justify-center gap-8 py-3 text-sm font-medium text-gray-700">
// //           <span className="cursor-pointer hover:text-red-600">Shop by Fabric</span>
// //           <span className="cursor-pointer hover:text-red-600">Shop by Style</span>
// //           <span className="cursor-pointer text-red-600">Sale</span>
// //           <span className="cursor-pointer hover:text-red-600">Best Sellers</span>
// //           <span className="cursor-pointer hover:text-red-600">Returns / Exchange</span>
// //           <span className="cursor-pointer hover:text-red-600">Contact Us</span>
// //           <span className="cursor-pointer hover:text-red-600">News</span>
// //         </div>
// //       </div>
      
// //       </div>
// //     </div>
// //   );
// // };

// // // export default Navbar;
// // import React, { useState } from "react";
// // import { FaRegUser, FaHeart, FaShoppingBag } from "react-icons/fa";

// // const Navbar = () => {
// //   const [showCurrency, setShowCurrency] = useState(false);
// //   const [showFabricMenu, setShowFabricMenu] = useState(false);
// //   const [showStyleMenu, setShowStyleMenu] = useState(false);

// //   const currencies = [
// //     { code: "INR", name: "India", flag: "🇮🇳" },
// //     { code: "USD", name: "USA", flag: "🇺🇸" },
// //     { code: "EUR", name: "Europe", flag: "🇪🇺" },
// //     { code: "GBP", name: "UK", flag: "🇬🇧" },
// //     { code: "AUD", name: "Australia", flag: "🇦🇺" },
// //     { code: "CAD", name: "Canada", flag: "🇨🇦" },
// //     { code: "AED", name: "UAE", flag: "🇦🇪" },
// //     { code: "JPY", name: "Japan", flag: "🇯🇵" },
// //     { code: "SGD", name: "Singapore", flag: "🇸🇬" },
// //     { code: "CNY", name: "China", flag: "🇨🇳" },
// //   ];

// //   const [selected, setSelected] = useState(currencies[0]);

// //   const fabricNames = [
// //     "Georgette", "Modal Cotton", "Mulmul", "Chanderi Silk", "Muslin", 
// //     "Royan", "Viscose", "Cota", "Crepe"
// //   ];

// //   const styleNames = [
// //     " Long Kurta", "Short Kurta", "Kurta Sets", "Bottam wear", "Sarees", 
// //     "Gown", "Dupatta", "Angrakha", 
// //   ];

// //   return (
// //     <div className="w-full bg-white shadow">
// //       {/* Top Strip */}
// //       <div className="bg-[#00484f] text-white text-xs text-center py-2 tracking-wider">
// //         WORLDWIDE SHIPPING
// //       </div>

// //       {/* Main Navbar */}
// //       <div className="sticky top-0 z-50 bg-white">
// //         <div className="px-6 py-2 flex items-center justify-between">
// //           {/* Left: Search Bar */}
// //           <div className="flex items-center w-1/4">
// //             <input
// //               type="text"
// //               placeholder="What you are looking for"
// //               className="w-full border rounded-lg text-[#00484f] font-bold px-2 py-2 text-sm outline-none"
// //             />
// //           </div>

// //           {/* Center: Logo */}
// //           <div className="w-1/3 flex justify-center">
// //             <img
// //               src="https://lucknowichikan.com/cdn/shop/files/lcs-final.png?v=1703666197&width=220"
// //               alt="Logo"
// //               className="h-12"
// //             />
// //           </div>

// //           {/* Right: Currency + Icons */}
// //           <div className="w-1/3 flex justify-end items-center gap-4 relative">
// //             {/* Currency Selector */}
// //             <div
// //               className="border rounded-lg px-2 py-1 cursor-pointer flex items-center gap-2"
// //               onClick={() => setShowCurrency(!showCurrency)}
// //             >
// //               <span>{selected.flag}</span>
// //               <span className="text-sm">{selected.code}</span>
// //             </div>

// //             {/* Currency Dropdown */}
// //             {showCurrency && (
// //               <div className="absolute top-12 right-20 bg-white shadow-lg border rounded-lg w-40 z-50">
// //                 {currencies.map((c) => (
// //                   <div
// //                     key={c.code}
// //                     className="px-3 py-2 hover:bg-gray-100 flex items-center gap-2 cursor-pointer"
// //                     onClick={() => {
// //                       setSelected(c);
// //                       setShowCurrency(false);
// //                     }}
// //                   >
// //                     <span>{c.flag}</span>
// //                     <span className="text-sm">{c.name}</span>
// //                   </div>
// //                 ))}
// //               </div>
// //             )}

// //             {/* Icons */}
// //             <FaRegUser className="text-xl cursor-pointer" />
// //             <FaHeart className="text-xl cursor-pointer" />
// //             <FaShoppingBag className="text-xl cursor-pointer" />
// //           </div>
// //         </div>

// //         {/* Bottom Row (Menu) */}
// //         <div className="border-t border-gray-200 relative">
// //           <div className="flex justify-center gap-8 py-6 text-xl font-medium text-[#4e3d35]">
            
// //             {/* Shop by Fabric */}
// //             <div className="relative">
// //               <span
// //                 className="cursor-pointer text-[#11545a] text-sm hover:text-red-600"
// //                 onClick={() => {
// //                   setShowFabricMenu(!showFabricMenu);
// //                   setShowStyleMenu(false);
// //                 }}
// //               >
// //                 Shop by Fabric
// //               </span>

// //               {showFabricMenu && (
// //                 <div className="absolute top-6 left-0 bg-white shadow-lg border rounded-lg w-40 h-[420px] overflow-auto z-50">
// //                   {fabricNames.map((name, index) => (
// //                     <div
// //                       key={index}
// //                       className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
// //                       onClick={() => setShowFabricMenu(false)}
// //                     >
// //                       {name}
// //                     </div>
// //                   ))}
// //                 </div>
// //               )}
// //             </div>

// //             {/* Shop by Style */}
// //             <div className="relative">
// //               <span
// //                 className="cursor-pointer text-[#11545a] text-sm hover:text-red-600"
// //                 onClick={() => {
// //                   setShowStyleMenu(!showStyleMenu);
// //                   setShowFabricMenu(false);
// //                 }}
// //               >
// //                 Shop by Style
// //               </span>

// //               {showStyleMenu && (
// //                 <div className="absolute top-6 left-0 bg-white shadow-lg border rounded-lg w-40 h-[420px] overflow-auto z-50">
// //                   {styleNames.map((name, index) => (
// //                     <div
// //                       key={index}
// //                       className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
// //                       onClick={() => setShowStyleMenu(false)}
// //                     >
// //                       {name}
// //                     </div>
// //                   ))}
// //                 </div>
// //               )}
// //             </div>

// //             <span className="cursor-pointer text-sm text-red-600">Sale</span>
// //             <span className="cursor-pointer text-[#11545a] text-sm hover:text-red-600">Best Sellers</span>
// //             <span className="cursor-pointer text-[#11545a] text-sm hover:text-red-600">Returns / Exchange</span>
// //             <span className="cursor-pointer text-[#11545a] text-sm hover:text-red-600">Contact Us</span>
// //             <span className="cursor-pointer text-[#11545a] text-sm hover:text-red-600">News</span>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Navbar;
// import React, { useState } from "react";
// import { FaRegUser, FaHeart, FaShoppingBag } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";


// const Navbar = () => {
//   const [showCurrency, setShowCurrency] = useState(false);
//   const [showFabricMenu, setShowFabricMenu] = useState(false);
//   const [showStyleMenu, setShowStyleMenu] = useState(false);
//   const navigate = useNavigate();  

//   const currencies = [
//     { code: "INR", name: "India", flag: "🇮🇳" },
//     { code: "USD", name: "USA", flag: "🇺🇸" },
//     { code: "EUR", name: "Europe", flag: "🇪🇺" },
//     { code: "GBP", name: "UK", flag: "🇬🇧" },
//     { code: "AUD", name: "Australia", flag: "🇦🇺" },
//     { code: "CAD", name: "Canada", flag: "🇨🇦" },
//     { code: "AED", name: "UAE", flag: "🇦🇪" },
//     { code: "JPY", name: "Japan", flag: "🇯🇵" },
//     { code: "SGD", name: "Singapore", flag: "🇸🇬" },
//     { code: "CNY", name: "China", flag: "🇨🇳" },
//   ];

//   const [selected, setSelected] = useState(currencies[0]);

//   const fabricNames = [
//     "Georgette", "Modal Cotton", "Mulmul", "Chanderi Silk", "Muslin",
//     "Royan", "Viscose", "Cota", "Crepe"
//   ];

//   const styleNames = [
//     "Long Kurta", "Short Kurta", "Kurta Sets", "Bottom Wear", "Sarees",
//     "Gown", "Dupatta", "Angrakha",
//   ];

//   const menuItems = [
//     { name: "Sale", color: "text-red-600" },
//     { name: "Best Sellers" },
//     { name: "Returns / Exchange" },
//     { name: "Contact Us" },
//     { name: "News" },
//   ];

//   return (
//     <div className="w-full bg-white shadow">
//       {/* Top Strip */}
//       <div className="bg-[#00484f] text-white text-xs text-center py-2 tracking-wider">
//         WORLDWIDE SHIPPING
//       </div>

//       {/* Main Navbar */}
//       <div className="sticky top-0 z-50 bg-white">
//         <div className="px-6 py-2 flex items-center justify-between">
//           {/* Left: Search Bar */}
//           <div className="flex items-center w-1/4">
//             <input
//               type="text"
//               placeholder="What you are looking for"
//               className="w-full border rounded-lg text-[#00484f] font-bold px-2 py-2 text-sm outline-none"
//             />
//           </div>

//           {/* Center: Logo */}
//           <div className="w-1/3 flex justify-center">
//             <img
//               src="https://lucknowichikan.com/cdn/shop/files/lcs-final.png?v=1703666197&width=220"
//               alt="Logo"
//               className="h-12"
//                     onClick={() => navigate("/")} 

//             />
//           </div>

//           {/* Right: Currency + Icons */}
//           <div className="w-1/3 flex justify-end items-center gap-4 relative">
//             {/* Currency Selector */}
//             <div
//               className="border rounded-lg px-2 py-1 cursor-pointer flex items-center gap-2"
//               onClick={() => setShowCurrency(!showCurrency)}
//             >
//               <span>{selected.flag}</span>
//               <span className="text-sm">{selected.code}</span>
//             </div>

//             {/* Currency Dropdown */}
//             {showCurrency && (
//               <div className="absolute top-12 right-0 bg-white shadow-lg border rounded-lg w-40 z-50">
//                 {currencies.map((c) => (
//                   <div
//                     key={c.code}
//                     className="px-3 py-2 hover:bg-gray-100 flex items-center gap-2 cursor-pointer"
//                     onClick={() => {
//                       setSelected(c);
//                       setShowCurrency(false);
//                     }}
//                   >
//                     <span>{c.flag}</span>
//                     <span className="text-sm">{c.name}</span>
//                   </div>
//                 ))}
//               </div>
//             )}

//             {/* Icons */}
//             <FaRegUser className="text-xl cursor-pointer" />
//             <FaHeart className="text-xl cursor-pointer" />
//             <FaShoppingBag className="text-xl cursor-pointer" />
//           </div>
//         </div>

//         {/* Bottom Row (Menu) */}
//         <div className="border-t border-gray-200">
//           <div className="flex justify-center gap-2 py-6 text-sm font-medium text-[#4e3d35]">
            
//             {/* Shop by Fabric */}
//             <div className="relative">
//               <span
//                 className="cursor-pointer text-[#11545a] hover:text-red-600 px-2"
//                 onClick={() => {
//                   setShowFabricMenu(!showFabricMenu);
//                   setShowStyleMenu(false);
//                 }}
//               >
//                 Shop by Fabric
//               </span>

//               {showFabricMenu && (
//                 <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white shadow-lg border rounded-lg w-40 h-[420px] overflow-auto z-50">
//                   {fabricNames.map((name, index) => (
//                     <div
//                       key={index}
//                       className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
//                       onClick={() => setShowFabricMenu(false)}
//                     >
//                       {name}
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Shop by Style */}
//             <div className="relative">
//               <span
//                 className="cursor-pointer text-[#11545a] hover:text-red-600 px-2"
//                 onClick={() => {
//                   setShowStyleMenu(!showStyleMenu);
//                   setShowFabricMenu(false);
//                 }}
//               >
//                 Shop by Style
//               </span>

//               {showStyleMenu && (
//                 <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white shadow-lg border rounded-lg w-40 h-[420px] overflow-auto z-50">
//                   {styleNames.map((name, index) => (
//                     <div
//                       key={index}
//                       className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
//                       onClick={() => setShowStyleMenu(false)}
//                     >
//                       {name}
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Other Menu Items */}
//             {menuItems.map((item, idx) => (
//               <div key={idx}>
//                 <span
//                   className={`cursor-pointer px-2 ${
//                     item.color ? item.color : "text-[#11545a] hover:text-red-600"
//                   }`}
//                 >
//                   {item.name}
//                 </span>
//               </div>
//             ))}

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;


import React, { useState } from "react";
import { FaRegUser, FaHeart, FaShoppingBag, FaBars } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";

const Navbar = () => {
  const navigate = useNavigate();

  const [showCurrency, setShowCurrency] = useState(false);
  const [showFabricMenu, setShowFabricMenu] = useState(false);
  const [showStyleMenu, setShowStyleMenu] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const currencies = [
    { code: "INR", name: "India", flag: "🇮🇳" },
    { code: "USD", name: "USA", flag: "🇺🇸" },
  ];
  const [selected, setSelected] = useState(currencies[0]);

  const fabricNames = ["Georgette", "Modal Cotton", "Mulmul"];
  const styleNames = ["Long Kurta", "Short Kurta", "Kurta Sets"];
  const menuItems = ["Sale", "Best Sellers", "Returns / Exchange", "Contact Us", "News"];

  const toggleDrawer = (open) => () => setDrawerOpen(open);

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation">
      <List>
        <ListItem>
          <ListItemText primary="Shop by Fabric" />
        </ListItem>
        {fabricNames.map((f) => (
          <ListItem key={f} disablePadding>
            <ListItemButton>{f}</ListItemButton>
          </ListItem>
        ))}
      </List>
      <List>
        <ListItem>
          <ListItemText primary="Shop by Style" />
        </ListItem>
        {styleNames.map((s) => (
          <ListItem key={s} disablePadding>
            <ListItemButton>{s}</ListItemButton>
          </ListItem>
        ))}
      </List>
      <List>
        <ListItem>
          <ListItemText primary="Other Menu" />
        </ListItem>
        {menuItems.map((m) => (
          <ListItem key={m} disablePadding>
            <ListItemButton>{m}</ListItemButton>
          </ListItem>
        ))}
      </List>
      <List>
        <ListItem>
          <ListItemText primary="Currency" />
        </ListItem>
        {currencies.map((c) => (
          <ListItem key={c.code} disablePadding>
            <ListItemButton
              onClick={() => {
                setSelected(c);
                setDrawerOpen(false);
              }}
            >
              {c.flag} {c.code}
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <List className="flex justify-around mt-4">
        <FaRegUser className="text-xl cursor-pointer" />
        <FaHeart className="text-xl cursor-pointer" />
        <FaShoppingBag className="text-xl cursor-pointer" />
      </List>
    </Box>
  );

  return (
    <div className="w-full sticky top-0 z-50 bg-white shadow">
      {/* Top Strip */}
      <div className="bg-[#00484f] text-white text-xs text-center py-2 tracking-wider">
        WORLDWIDE SHIPPING
      </div>

      {/* Main Navbar */}
      <div className="px-6 py-2 h-28 bg-[#fef9f3] flex items-center justify-between">
        {/* Mobile: Logo left + Hamburger right */}
        <div className="flex items-center justify-between w-full md:hidden">
          <img
            src="https://lucknowichikan.com/cdn/shop/files/lcs-final.png?v=1703666197&width=220"
            alt="Logo"
            className="h-12 cursor-pointer"
            onClick={() => navigate("/")}
          />
          <FaBars className="text-xl cursor-pointer" onClick={toggleDrawer(true)} />
        </div>

        {/* Desktop/Tablet: Search + Logo + Icons */}
        <div className="hidden md:flex items-center justify-between w-full">
          {/* Left: Search */}
          <div className="w-1/4">
            <input
              type="text"
              placeholder="What you are looking for"
              className="w-full border rounded-lg text-[#00484f] font-bold px-2 py-2 text-sm outline-none"
            />
          </div>

          {/* Center: Logo */}
          <div className="w-1/3 flex justify-center">
            <img
              src="https://lucknowichikan.com/cdn/shop/files/lcs-final.png?v=1703666197&width=220"
              alt="Logo"
              className="h-18 cursor-pointer"
              onClick={() => navigate("/")}
            />
          </div>

          {/* Right: Icons + Currency */}
          <div className="w-1/3 flex justify-end items-center gap-4 relative">
            <div
              className="border rounded-lg px-2 py-1 cursor-pointer flex items-center gap-2"
              onClick={() => setShowCurrency(!showCurrency)}
            >
              <span>{selected.flag}</span>
              <span className="text-sm">{selected.code}</span>
            </div>

            {showCurrency && (
              <div className="absolute top-12 right-0 bg-white shadow-lg border rounded-lg w-40 z-50">
                {currencies.map((c) => (
                  <div
                    key={c.code}
                    className="px-3 py-2 hover:bg-gray-100 flex items-center gap-2 cursor-pointer"
                    onClick={() => {
                      setSelected(c);
                      setShowCurrency(false);
                    }}
                  >
                    <span>{c.flag}</span>
                    <span className="text-sm">{c.name}</span>
                  </div>
                ))}
              </div>
            )}

            <FaRegUser className="text-xl cursor-pointer" />
            <FaHeart className="text-xl cursor-pointer" />
            <FaShoppingBag className="text-xl cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Bottom Row Menu (Desktop) */}
      <div className="hidden md:flex border-t  bg-[#fef9f3] border-gray-200 justify-center gap-2 py-6 text-sm font-medium text-[#4e3d35]">
        {/* Fabric */}
        <div className="relative">
          <span
            className="cursor-pointer text-[#11545a] hover:text-red-600 px-2"
            onClick={() => {
              setShowFabricMenu(!showFabricMenu);
              setShowStyleMenu(false);
            }}
          >
            Shop by Fabric
          </span>
          {showFabricMenu && (
            <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white shadow-lg border rounded-lg w-40 h-[420px] overflow-auto z-50">
              {fabricNames.map((name) => (
                <div
                  key={name}
                  className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => setShowFabricMenu(false)}
                >
                  {name}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Style */}
        <div className="relative">
          <span
            className="cursor-pointer text-[#11545a] hover:text-red-600 px-2"
            onClick={() => {
              setShowStyleMenu(!showStyleMenu);
              setShowFabricMenu(false);
            }}
          >
            Shop by Style
          </span>
          {showStyleMenu && (
            <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white shadow-lg border rounded-lg w-40 h-[420px] overflow-auto z-50">
              {styleNames.map((name) => (
                <div
                  key={name}
                  className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => setShowStyleMenu(false)}
                >
                  {name}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Other Menu Items */}
        {menuItems.map((item) => (
          <span key={item} className="cursor-pointer px-2 text-[#11545a] hover:text-red-600">
            {item}
          </span>
        ))}
      </div>

      {/* MUI Drawer for Mobile */}
      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
    </div>
  );
};

export default Navbar;
