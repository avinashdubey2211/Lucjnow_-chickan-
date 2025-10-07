
// // import './App.css'
// // import Fooder from './Fooder'
// // import Hearder from './Hearder'
// // import HeroBanner from './HeroBanner'
// // import Insta from './Insta'
// // import Navbar from './Navbar'
// // import ProductCarousel from './ProductCarousel'
// // import Sale from './Sale'
// // import Home from './Pages/Home/index.jsx'

// // import Seller from './Seller'
// // import Shop from './Shop'
// // import Testimonials from './Testimonials'
// // import Text from './Text'

// // function App() {
 

// //   return (
// //   <>

// //     <Navbar/>
// //     <Hearder/>
// //     <HeroBanner/>
// //     <ProductCarousel/>
// //     <Sale/>
// //     <Shop/>
// //     <Seller/>
// //     <Insta/>
// //     <Testimonials/>
// //     <Text/>
// //     <Fooder/>
// //   </>
// //   )
// // }

// // export default App



// // import './App.css'
// // import { BrowserRouter as Router, Routes, Route, useLocation, } from 'react-router-dom'


// // function App() {
 

// //   return (
// //   <>

// //     <Navbar/>
    
// //   </>
// //   )
// // }

// // export default App
// // // App.js
// // import React from "react";
// // import "./App.css";
// // import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// // import Navbar from "./Navbar";
// // import Home from './Pages/Home/index.jsx'

// // import Detail_page from "./Detail_page";  
             

// // function App() {
// //   return (
// //     <Router>
// //       <Navbar />
// //       <Routes>
// //         {/* Home page route */}
// //         <Route path="/" element={<Home />} />

// //         {/* Detail page route */}
// //         <Route path='/' element={<Home/>}/>

// //         <Route path="/detail_page" element={<Detail_page />} />
// //       </Routes>
// //     </Router>
// //   );
// // }

// // export default App;


// import React from "react";
// import "./App.css";
// import { BrowserRouter as Router, Routes, Route,  useLocation  } from "react-router-dom";
// import Navbar from "./Navbar";
// import { FaWhatsapp } from 'react-icons/fa'; 

// import Home from './Pages/Home/Index.jsx';      
// import Detail_page from "./Detail_page";  
// import Card_Detail_Page from "./Card_Detail_Page.jsx";




// function App() {
//   return (
//     <>
    
//     <Router>
    
//       <Navbar />
//       <Routes>
//         {/* Home page route */}
//         <Route path="/" element={<Home />} />

//         {/* Detail page route */}
//         <Route path="/detail_page" element={<Detail_page />} />
//                 <Route path="/card_detail_page" element={<Card_Detail_Page />} />

//       </Routes>
//     </Router>



//    <a
//   href="https://wa.me/917317018945"
//   target="_blank"
//   rel="noopener noreferrer"
//   className="fixed bottom-5   right-26 md:right-40 lg:right-10 sm:right-30 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition duration-300"
// >
//   <FaWhatsapp size={30} />
// </a>
// </>

//   );
// }

// export default App;
import React, { useEffect } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import { FaWhatsapp } from "react-icons/fa";

import Home from "./Pages/Home/Index.jsx";
import Detail_page from "./Detail_page";
import Card_Detail_Page from "./Card_Detail_Page.jsx";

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
      </Routes>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/917317018945"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-10 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition duration-300"
      >
        <FaWhatsapp size={30} />
      </a>
    </Router>
  );
}

export default App;
