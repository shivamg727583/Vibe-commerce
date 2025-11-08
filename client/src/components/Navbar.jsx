import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, LogOut, LogIn } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const [count,setCount] = useState(0);
  const {logout , token} = useContext(AuthContext);
  const {cart} = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };


  useEffect(() => {
     setCount(cart.length);
  }, [cart]);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-blue-600">
          Vibe Commerce
        </Link>
        <div className="flex items-center gap-4">
          
          {token ? (
            <>
            <Link to="/cart" className="flex items-center gap-1 relative">
            <ShoppingCart size={18} /> Cart
            <span className="rounded-full bg-blue-600 text-white flex items-center justify-center p-1 px-2">
              {count}
            </span>
          </Link>
              <Link to="/profile" className="flex items-center gap-1">
                <User size={18} /> Profile
              </Link>
              <button onClick={handleLogout} className="text-red-500 flex items-center gap-1">
                <LogOut size={18} /> Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="flex items-center gap-1">
              <LogIn size={18} /> Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
