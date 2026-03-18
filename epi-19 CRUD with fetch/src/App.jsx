import React from "react";
import ToDoApp from "./components/ToDoApp";
import Home from "./components/Home";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import Products from "./components/Products";
import ProductList from "./components/ProductList";
import NavBar from "./components/NavBar";
import NotFound from "./components/NotFound";
import NewProduct from "./components/NewProduct";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import '../node_modules/bootstrap/dist/css/bootstrap.min.css'

function App() {

  let user = "sherlin jasmine"

  return (
    <Router>

      <NavBar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />}>
          <Route index element={<ProductList />} />
          <Route path="list" element={<ProductList />} />
        </Route>

        <Route path="/login/:newUser" element={<Login />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/todo" element={<ToDoApp />} />
        <Route path="/newProduct" element={< NewProduct/>} />
        <Route path="*" element={<NotFound/>}/>

      </Routes>

    </Router>
  );
}

export default App;