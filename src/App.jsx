// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import LoginForm from "./components/LoginForm";
// import Footer from "./components/Footer";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <LoginForm />
//       <Home />
//       <Footer />
//     </>
//   );
// }

// export default App;


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoginForm from "./components/LoginForm";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Products from "./pages/Products";
import Footer from "./components/Footer";
// import ProductDetails from "./pages/ProductDetails.jsx";




function App() {
  return (
    <Router>
      <Navbar />
      <LoginForm />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/products" element={<Products />} />
        {/* <Route path="/product/:id" element={<ProductDetails />} /> */}




        

      </Routes>
       <Footer />
    </Router>
  );
}

export default App;
