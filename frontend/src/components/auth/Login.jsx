import React, { useState } from "react";
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from "./../../redux/authSlice";

import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";
import { setUser ,setToken} from "../../redux/authSlice.js";   
const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  
  const { loading, user } = useSelector((store) => store.auth);
    const navigate = useNavigate();
    const dispatch = useDispatch();
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  

   
  
    const handleSubmit = async (e) => {
      e.preventDefault();
  
      try {
        dispatch(setLoading(true));
  
       
        const res = await axios.post(
          "http://localhost:9000/api/v1/user/login",
          formData,
          {
            headers: { "Content-Type": "application/json" },
            withCredentials: true,
          }
        );
  
        console.log("Signup response:", res.data);
        console.log("User data:", res.data.user);
        console.log("Token:", res.data.token);  
        if (res.data.success) { 
         dispatch(setUser(res.data.user));
         dispatch(setToken(res.data.token));
          navigate("/allItems");
        } else {
          console.error(res.data.message);
        }
      } catch (error) {
        console.error("Error occurred during signup:", error.response?.data || error);
      } finally {
        dispatch(setLoading(false));
      }
    };
     useEffect(()=>{
        // if(user){
        //    navigate("/allItems");
        // }
    },[])


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Login to Your Account
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        <p className="text-sm text-gray-600 text-center mt-4">
          Don’t have an account?{" "}
          <a href="/" className="text-blue-600 hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
