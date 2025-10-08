
import React, { useEffect } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import { FaWhatsapp } from "react-icons/fa";

import Home from "./Pages/Home/Index.jsx";
import Detail_page from "./Detail_page";
import Card_Detail_Page from "./Card_Detail_Page.jsx";
import Return from "./Return.jsx";
import Contact from "./Contact.jsx";
import News from "./News.jsx";
import News_detail from "./News_detail.jsx";
import Login from "./Login.jsx";
import Heart from "./Heart.jsx";


function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <Router>
      {/* ScrollToTop must be inside Router */}
      <ScrollToTop />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail_page" element={<Detail_page />} />
        <Route path="/card_detail_page" element={<Card_Detail_Page />} />
                <Route path="/return" element={<Return />} />
               <Route path="/contact" element={<Contact />} />
              <Route path="/news" element={<News />} />
                   <Route path="/news_detail" element={<News_detail />} />
                  <Route path="/login" element={<Login/>} />
                  <Route path="/heart" element={<Heart/>} />






      </Routes>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/917317018945"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 z-50 left-10 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition duration-300"
      >
        <FaWhatsapp size={30} />
      </a>
    </Router>
  );
}

export default App;
