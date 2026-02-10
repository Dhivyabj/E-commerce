 import React, { useState } from "react";
 import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
 import Login from "./components/Login";
 import ItemList from "./components/ItemList";
 import CartView from "./components/CartView";
 import Navbar from "./components/Navbar";
 import Orders from "./components/Orders";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";  


 function App() {
   const [token, setToken] = useState(localStorage.getItem("token") || "");

   return (
     <div className="bg-gray-900 min-h-screen text-white">
       <Router>
         <Navbar token={token} setToken={setToken} />
         <div className="pt-24 px-6">
           {!token ? (
             <Login setToken={setToken} />
           ) : (
             <Routes>
               <Route path="/items" element={<ItemList token={token} />} />
               <Route path="/cart" element={<CartView token={token} />} />
               <Route path="/orders" element={<Orders token={token} />} />
               {/* Default route after login */}
               <Route path="/" element={<ItemList token={token} />} />
             </Routes>
           )}
         </div>
       </Router>

       <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />

     </div>
   );
 }

 export default App;

