import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import { useState } from "react";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <BrowserRouter>
      <nav className="navbar navbar-dark bg-dark p-3">
        <Link to="/" className="text-white me-3">Home</Link>
        <Link to="/cart" className="text-white">Cart ({cart.length})</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home setCart={setCart} />} />
        <Route path="/product/:id" element={<ProductDetails setCart={setCart} />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;