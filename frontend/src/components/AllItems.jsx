import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setAllItems } from "../redux/itemSlice";
import { setLoading ,setToken,setUser} from "../redux/authSlice";
import Footer from "./shared/Footer";

import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "./shared/Navbar";

import socket from "./socket";

const AllItems = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

   const { allItems } = useSelector((state) => state.item || {});
  const { loading } = useSelector((state) => state.auth); 
  // useEffect(() => {
  //   const fetchItems = async () => {
  //     try {
  //       dispatch(setLoading(true));
  //       const res = await axios.get("http://localhost:9000/api/v1/item/all", {
  //         withCredentials: true,
  //       });
  //       dispatch(setAllItems(res.data.items));
  //     } catch (error) {
  //       console.error("Error fetching items:", error);
  //     } finally {
  //       dispatch(setLoading(false));
  //     }
  //   };
  //   fetchItems();
  // }, [dispatch]);




     
  useEffect(() => {
  
    socket.emit("joinAllItemsRoom");

    socket.emit("getAllItems");

    socket.on("allItemsData", (items) => {
      setAllItems(items);
      setLoading(false);
    });

    socket.on("itemUpdated", ({ item }) => {
      setAllItems((prev) => prev.map((i) => (i._id === item._id ? item : i)));
    });

    socket.on("itemAdded", ({ item }) => {
      setAllItems((prev) => [item, ...prev]);
    });

    return () => {
      socket.emit("leaveAllItemsRoom");
      socket.off("allItemsData");
      socket.off("itemUpdated");
      socket.off("itemAdded");
    };
  }, []);
  


  if (loading) return <p>Loading...</p>;

  return ( 
    
    <div>   
      <div>
    <Navbar/>
  </div>
      <div>
      <div className="p-4">
  
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      {allItems.map((item) => (
        <div
          key={item._id}
          className="bg-white shadow p-4 rounded-lg cursor-pointer hover:shadow-lg transition"
          onClick={() => navigate(`/item/${item._id}`)}
        >
          
          {item.image && (
            <img
              src={item.image}
              alt={item.itemName}
              className="w-full h-40 object-cover rounded-md"
            />
          )}
          <h2 className="font-bold text-lg mt-2">{item.itemName}</h2>
          <p className="text-green-600 font-semibold">₹{item.price}</p>
        </div>
      ))}
    </div>
    </div>

    <div> 
      <Footer />  
    </div> 
  

    </div>
  

    </div>
  );
};

export default AllItems; 
