import React from "react";
import ToDoApp from "./components/ToDoApp";
import Home from "./components/Home";

import Login from "./components/Login";
import SignUp from "./components/SignUp";
import Products from "./components/Products";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ProductList from "./components/ProductList";
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'

function App() {
  let user="sherlin jasmine"
  return (
    <Router>
      <div className="app">
        <ol>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Products</Link></li>
          <li><Link to={`/login/${user}`}>Login</Link></li>
          <li><Link to="/sign-up">Sign Up</Link></li>
          <li><Link to="/todo">ToDoApp</Link></li>
        </ol>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route index element={<ProductList/>}/>
          <Route path="list" element={ <ProductList />} />
          <Route path="/login/:newUser" element={<Login />} />
          <Route path="/sign-Up" element={<SignUp />} />
          <Route path="/todo" element={<ToDoApp />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;