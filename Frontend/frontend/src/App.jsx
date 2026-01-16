import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Component/Navbar.jsx"; 
import Footer from "./Component/Footer.jsx";
import Home from "./Pages/Home.jsx";
import Products from "./Pages/Product.jsx";
import ProductDetail from "./Pages/ProductDetail.jsx";
import Cart from "./Pages/Cart.jsx";
import Contact from "./Pages/Contact.jsx";
import Login from "./Pages/BothLogin.jsx";
import Register from "./Pages/Register.jsx";
import Profile from "./Pages/Profile.jsx";
import Orders from "./Pages/Order.jsx";
import Dashboard from "./Pages/AdminDashboard.jsx";

function App() {
  return (
    <Router>
     <Navbar />
   

      <Routes>
     
         <Route path="/" element={<Home />} /> 
         <Route path="/products" element={<Products />} />
         <Route path="/products/:id" element={<ProductDetail />} />
         <Route path="/cart" element={<Cart />} />
         <Route path="/contact" element={<Contact />} />
         <Route path="/login" element={<Login />} />
         <Route path="/register" element={<Register />} />
         <Route path="/profile" element={<Profile />} />
         <Route path="orders" element={<Orders />} />
         <Route path="/admin/Dashboard" element={<Dashboard />} />
      </Routes>
         <Footer />
    </Router>
  );
}

export default App;
