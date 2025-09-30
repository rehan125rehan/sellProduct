import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser , setToken} from "../../redux/authSlice";
import { useSelector } from "react-redux";


const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    // dispatch(setUser(null));
    dispatch(setUser(null));
    dispatch(setToken(null));
    navigate("/"); // go to signup after logout
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        {/* Left - Logo */}
        <Link to="/" className="text-xl font-bold tracking-wide text-green-400">
          AuctionHub
        </Link>

        {/* Right - Navigation */}
        <div className="flex items-center gap-6">
          <Link to="/" className="hover:text-green-400 transition">
            Home
          </Link>
          <Link to="/profile" className="hover:text-green-400 transition">
            Profile
          </Link>
          <button
            onClick={handleLogout}
            className="bg-red-600 px-3 py-1 rounded-md hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
