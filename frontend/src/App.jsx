import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./components/auth/Signup.jsx";
import Login from "./components/auth/Login.jsx";
import "./index.css"; 
import AllItems from "./components/AllItems.jsx";
import ItemDescription from "./components/ItemDescription";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
         <Route path="/allItems" element={<AllItems />} />
          <Route path="/item/:id" element={<ItemDescription />} />
      </Routes>
    </BrowserRouter> 
  );
}  


export default App;
