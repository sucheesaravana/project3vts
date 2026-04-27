// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// // Layout components
// import Nav from "./components/Nav";
// import Footer from "./components/Footer";

// // Pages
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Solution from "./pages/Solution";
// import Service from "./pages/Service";
// import Contact from "./pages/Contact";

// function App() {
//   return (
//     <BrowserRouter>
//       <Nav />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/solution" element={<Solution />} />
//         <Route path="/service" element={<Service />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>

//       <Footer />
//     </BrowserRouter>
//   );
// }

// export default App;






import React from "react";
import { Routes, Route } from "react-router-dom";

// Layout components
import Nav from "./components/Nav";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Solution from "./pages/Solution";
import Service from "./pages/Service";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/solution" element={<Solution />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;