
import React, { useState } from "react";
import { FaRegUser, FaHeart, FaShoppingBag, FaBars } from "react-icons/fa";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";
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
  const [cartOpen, setCartOpen] = useState(false);

  const currencies = [
    { code: "INR", name: "India", flag: "🇮🇳" },
    { code: "USD", name: "USA", flag: "🇺🇸" },
    { code: "EUR", name: "Europe", flag: "🇪🇺" },
    { code: "GBP", name: "UK", flag: "🇬🇧" },
    { code: "AUD", name: "Australia", flag: "🇦🇺" },
    { code: "CAD", name: "Canada", flag: "🇨🇦" },
    { code: "AED", name: "UAE", flag: "🇦🇪" },
    { code: "JPY", name: "Japan", flag: "🇯🇵" },
    { code: "SGD", name: "Singapore", flag: "🇸🇬" },
    { code: "CNY", name: "China", flag: "🇨🇳" },
  ];
  const [selected, setSelected] = useState(currencies[0]);

  const fabricNames = [
    "Georgette", "Modal Cotton", "Mulmul", "Chanderi Silk", "Muslin",
    "Royan", "Viscose", "Cota", "Crepe"
  ];

  const styleNames = [
    "Long Kurta", "Short Kurta", "Kurta Sets", "Bottom wear", "Sarees",
    "Gown", "Dupatta", "Angrakha",
  ];

  const menuItems = [
    { label: "Sale", path: "/detail_page" },
    { label: "Best Sellers", path: "/detail_page" },
    { label: "Returns / Exchange", path: "/return" },
    { label: "Contact Us", path: "/contact" },
    { label: "News", path: "/news" },
  ];

  const toggleDrawer = (open) => () => setDrawerOpen(open);
  const toggleCart = (open) => () => setCartOpen(open);

  // ✅ MOBILE DRAWER MENU
  const DrawerList = (
    <Box sx={{ width: 270 }} role="presentation">
      <List>
        {/* Fabric Menu */}
        <ListItemButton onClick={() => setShowFabricMenu(!showFabricMenu)}>
          <span className="flex items-center justify-between w-full font-semibold">
            🧵 Shop by Fabric
            {showFabricMenu ? <IoIosArrowDown /> : <IoIosArrowForward />}
          </span>
        </ListItemButton>
        {showFabricMenu &&
          fabricNames.map((f) => (
            <ListItem key={f} disablePadding>
              <ListItemButton
                sx={{ pl: 4 }}
                onClick={() => {
                  navigate(`/fabric/${f.toLowerCase().replace(/\s+/g, '-')}`);
                  setDrawerOpen(false);
                  setShowFabricMenu(false);
                }}
              >
                <ListItemText primary={f} />
              </ListItemButton>
            </ListItem>
          ))}

        {/* Style Menu */}
        <ListItemButton onClick={() => setShowStyleMenu(!showStyleMenu)}>
          <span className="flex items-center justify-between w-full font-semibold">
            👗 Shop by Style
            {showStyleMenu ? <IoIosArrowDown /> : <IoIosArrowForward />}
          </span>
        </ListItemButton>
        {showStyleMenu &&
          styleNames.map((s) => (
            <ListItem key={s} disablePadding>
              <ListItemButton
                sx={{ pl: 4 }}
                onClick={() => {
                  navigate(`/style/${s.toLowerCase().replace(/\s+/g, '-')}`);
                  setDrawerOpen(false);
                  setShowStyleMenu(false);
                }}
              >
                <ListItemText primary={s} />
              </ListItemButton>
            </ListItem>
          ))}

        {/* Other Menu Items */}
        {menuItems.map((m) => (
          <ListItem key={m.label} disablePadding>
            <ListItemButton
              onClick={() => {
                navigate(m.path);
                setDrawerOpen(false);
              }}
            >
              <ListItemText primary={m.label} />
            </ListItemButton>
          </ListItem>
        ))}

        {/* Icons */}
        <List className="flex justify-around mt-4 border-t pt-3">
          <FaRegUser
            className="text-xl cursor-pointer"
            onClick={() => {
              navigate("/login");
              setDrawerOpen(false);
            }}
          />
          <FaHeart
            className="text-xl cursor-pointer"
            onClick={() => {
              navigate("/heart");
              setDrawerOpen(false);
            }}
          />
          <FaShoppingBag
            className="text-xl cursor-pointer"
            onClick={() => {
              toggleCart(true)();
              setDrawerOpen(false);
            }}
          />
        </List>
      </List>
    </Box>
  );

  const CartDrawer = (
    <Box sx={{ width: 300 }} role="presentation" className="p-4">
      <h2 className="text-xl font-semibold mb-4">Your Cart</h2>
      <p className="text-gray-600">Your cart is currently empty.</p>
    </Box>
  );

  return (
    <>
 <div className="bg-[#00484f] text-white text-xs text-center py-2 tracking-wider">
        WORLDWIDE SHIPPING
      </div>
          <div className="w-full sticky top-0 z-50    bg-white shadow">
    
      {/* Top Strip */}


      {/* Main Navbar */}
      <div className="px-4 sm:px-6 py-2 h-32 bg-[#fef9f3] flex items-center justify-between">
        {/* Mobile View */}
        <div className="flex items-center justify-between w-full md:hidden">
          <img
            src="https://lucknowichikan.com/cdn/shop/files/lcs-final.png?v=1703666197&width=220"
            alt="Logo"
            className="h-10  md:h-28  cursor-pointer"
            onClick={() => navigate("/")}
          />

          <div className="flex items-center gap-2 relative">
            {/* Currency Selector */}
            {/* <div
              className="border rounded-lg px-2 py-1 cursor-pointer flex items-center gap-1"
              onClick={() => setShowCurrency(!showCurrency)}
            >
              <span>{selected.flag}</span>
              <span className="text-sm">{selected.code}</span>
            </div> */}
            {showCurrency && (
              <div className="absolute top-12 right-0 bg-white shadow-lg border rounded-lg w-32 z-50">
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
                    <span className="text-sm">{c.code}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Icons */}
            <FaRegUser
              className="text-xl text-[#17595f] cursor-pointer"
              onClick={() => navigate("/login")}
            />
            <FaHeart
              className="text-xl text-[#17595f] cursor-pointer"
              onClick={() => navigate("/heart")}
            />
            <FaShoppingBag
              className="text-xl text-[#17595f] cursor-pointer"
              onClick={toggleCart(true)}
            />
            <FaBars
              className="text-xl text-[#17595f] cursor-pointer"
              onClick={toggleDrawer(true)}
            />
          </div>
        </div>

        {/* Desktop/Tablet */}
        <div className="hidden md:flex items-center justify-between w-full">
          {/* Search */}
          <div className="w-1/4">
            <input
              type="text"
              placeholder="What you are looking for"
              className="w-full border rounded-lg text-[#00484f] font-bold px-2 py-2 text-sm outline-none"
            />
          </div>

          {/* Logo */}
          <div className="w-1/3 flex justify-center">
            <img
              src="https://lucknowichikan.com/cdn/shop/files/lcs-final.png?v=1703666197&width=220"
              alt="Logo"
              className="h-16 cursor-pointer"
              onClick={() => navigate("/")}
            />
          </div>

          {/* Right Icons + Currency */}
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

            <FaRegUser
              className="text-xl text-[#17595f] cursor-pointer"
              onClick={() => navigate("/login")}
            />
            <FaHeart
              className="text-xl text-[#17595f] cursor-pointer"
              onClick={() => navigate("/heart")}
            />
            <FaShoppingBag
              className="text-xl text-[#17595f] cursor-pointer"
              onClick={toggleCart(true)}
            />
          </div>
        </div>
      </div>

      {/* Desktop Bottom Menu */}
     





      {/* Drawers */}
     
    </div>

     <div className="hidden md:flex border-t bg-[#fef9f3] border-gray-200 justify-center gap-2 py-6 text-sm font-medium text-[#4e3d35]">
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
                <div key={name} className="px-3 py-2 hover:bg-gray-100 cursor-pointer">{name}</div>
              ))}
            </div>
          )}
        </div>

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
                <div key={name} className="px-3 py-2 hover:bg-gray-100 cursor-pointer">{name}</div>
              ))}
            </div>
          )}
        </div>

        {menuItems.map((item) => (
          <span
            key={item.label}
            onClick={() => navigate(item.path)}
            className="cursor-pointer px-2 hover:text-red-600 transition-colors"
          >
            {item.label}
          </span>
        ))}
      </div>

     <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>

      <Drawer anchor="right" open={cartOpen} onClose={toggleCart(false)}>
        {CartDrawer}
      </Drawer>

    </>
  );
};

export default Navbar;
