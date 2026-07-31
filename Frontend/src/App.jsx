import {Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Products from "./pages/Products.jsx";
import ProductDetails from "./pages/ProductDetails";
import AllProducts from "./pages/AllProducts";
import Cart from "./pages/Cart";
import AuthModal from "./components/auth/AuthModal";
import MyOrders from "./pages/MyOrders";
// import Admin from "./pages/Admin";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<AllProducts />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<MyOrders />}/>
    </Routes>

    <AuthModal/>
  </>
  );
}

export default App;
