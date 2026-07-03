import {Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
import Products from "./pages/Products.jsx";
import ProductDetails from "./pages/ProductDetails";

// import Cart from "./pages/Cart";
// import Admin from "./pages/Admin";

function App() {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products/>} />
        <Route path="/products/:id" element={<ProductDetails />} />
        {/* <Route path="/login" element={<Login />} /> */}
        {/* <Route path="/register" element={<Register />} /> */}
        {/* <Route path="/cart" element={<Cart />} /> */}
        {/* <Route path="/admin" element={<Admin />} /> */}
      // </Routes>
  );
}

export default App;
