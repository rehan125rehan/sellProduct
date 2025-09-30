
// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";

// const ItemDescription = () => {
//   const { id } = useParams();
//   const [item, setItem] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [bidAmount, setBidAmount] = useState("");
//   const [timeLeft, setTimeLeft] = useState(0);

//   const navigate = useNavigate();
//   const { token, user } = useSelector((store) => store.auth);


//   const [showPopup, setShowPopup] = useState(false);
//   const [popupMsg, setPopupMsg] = useState("");

//   const fetchItem = async (ids) => {
//     try {
//       const res = await fetch(`http://localhost:9000/api/v1/item/${ids}`, {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         credentials: "include",
//       });
//       const data = await res.json();
//       if (data.success) {
//         setItem(data.item);
//         if (data.item.auctionEnd) {
//           const endTime = new Date(data.item.auctionEnd).getTime();
//           const now = new Date().getTime();
//           setTimeLeft(Math.max(0, Math.floor((endTime - now) / 1000)));
//         }
//       }
//     } catch (err) {
//       console.error("Error fetching item:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (!id) return;
//     fetchItem(id);
//     const interval = setInterval(() => fetchItem(id), 5000);
//     return () => clearInterval(interval);
//   }, [id]);

//   useEffect(() => {
//     if (!timeLeft) return;
//     const timer = setInterval(() => {
//       setTimeLeft((prev) => {
//         if (prev <= 1) {
//           clearInterval(timer);
//           closeAuction();
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);
//     return () => clearInterval(timer);
//   }, [timeLeft]);


//   const handlePlaceBid = async () => {
//     try {
//       const res = await fetch(`http://localhost:9000/api/v1/item/${id}/bid`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
//         credentials: "include",
//         body: JSON.stringify({ amount: bidAmount }),
//       });

//       const data = await res.json();

//       console.log("Bid response:", data);

    
//       if (data.success) {
//         setBidAmount("");
//         fetchItem(id);
//         setPopupMsg("Your bid has been placed successfully!");
//         setShowPopup(true);
//       } else {

//         setPopupMsg(data.message || "Failed to place bid");
//         setShowPopup(true);
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };


//   const closeAuction = async () => {
//     try {
//       const res = await fetch(`http://localhost:9000/api/v1/item/${id}/close`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         credentials: "include",
//       });
//       const data = await res.json();
//       if (data.success) {
//         setItem(data.item);
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   if (loading) return <p>Loading...</p>;
//   if (!item) return <p>Item not found</p>;

//   const highestBid = item.bids?.length ? Math.max(...item.bids.map((b) => b.amount)) : item.price;

//   const userHasBid = item.bids?.some((b) => b.user?._id === user?._id);


//   const auctionClosed = timeLeft <= 0 || item.status !== "live";

//   const disableBid = auctionClosed || userHasBid;

//   return (
//     <div className="p-6 max-w-4xl mx-auto bg-white shadow-md rounded-lg flex gap-6">
//       {/* Left side: item details */}
//       <div className="flex-1">
//         {item.image && <img src={item.image} alt={item.itemName} className="w-full h-64 object-cover rounded-md mb-4" />}
//         <h1 className="text-2xl font-bold mb-2">{item.itemName}</h1>
//         <p className="text-green-600 text-xl font-semibold mb-2">₹{item.price}</p>
//         <p className="text-gray-600">Quantity: {item.quantity}</p>
//         <p className="text-gray-600">Created At: {new Date(item.createdAt).toLocaleString()}</p>
//         <p className="text-gray-600">Auction Ends At: {new Date(item?.auctionEnd).toLocaleString()}</p>
//         <p className="text-gray-600">Status: {item.status}</p>

//         {item.status === "live" && (
//           <>
//             <p className="text-gray-500 text-sm mt-2">
//               Time Left: {Math.floor(timeLeft / 3600)}h {Math.floor((timeLeft % 3600) / 60)}m {timeLeft % 60}s
//             </p>

//             {timeLeft > 0 ? (
//               <>
            
//                 <input
//                   type="number"
//                   value={bidAmount}
//                   onChange={(e) => setBidAmount(e.target.value)}
//                   placeholder="Enter your bid"
//                   className="mt-2 p-2 border rounded w-full"
//                   disabled={disableBid}
//                 />

                
//                 <button
//                   onClick={() => {
//                     if (auctionClosed) {
//                       setPopupMsg("Auction has finished. No further bids allowed.");
//                       setShowPopup(true);
//                     } else if (userHasBid) {
//                       setPopupMsg("You already placed a bid for this item.");
//                       setShowPopup(true);
//                     } else {
//                       handlePlaceBid();
//                     }
//                   }}
//                   disabled={disableBid}
//                   className="mt-2 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
//                 >
//                   Place Bid
//                 </button>
//               </>
//             ) : (
//               <p className="mt-2 font-semibold text-red-600">Bid expired</p>
//             )}

//             <p className="mt-2">Highest Bid: ₹{highestBid}</p>
//           </>
//         )}

   
//         {showPopup && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//             <div className="bg-white p-6 rounded shadow-lg max-w-sm w-full text-center">
//               <h2 className="text-xl font-bold mb-4">{popupMsg}</h2>
//               <button
//                 onClick={() => setShowPopup(false)}
//                 className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         )}

//         {item.status === "sold" && <p className="mt-4 font-bold text-lg">Winner: {item.winner?.fullname}</p>}
//         {item.status === "expired" && <p className="mt-4 font-bold text-lg">No bids placed. Auction expired.</p>}

//         <button
//           onClick={() => navigate("/allItems")}
//           className="mt-6 w-full bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600"
//         >
//           Back to Items
//         </button>
//       </div>

//       <div className="w-1/3 bg-gray-50 p-4 rounded-lg overflow-y-auto max-h-[500px]">
//         <h2 className="text-lg font-bold mb-2">Bids</h2>
//         {item.bids?.length ? (
//           <ul>
//             {item.bids.map((b, index) => (
//               <li key={index} className="flex justify-between border-b py-2">
//                 <span>{b.user?.fullname || "Unknown"}</span>
//                 <span>₹{b.amount}</span>
//               </li>
//             ))}
//           </ul>
//         ) : (
//           <p>No bids yet</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ItemDescription;



// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import socket from "./socket";

// const ItemDescription = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { token, user } = useSelector((store) => store.auth);

//   const [item, setItem] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [bidAmount, setBidAmount] = useState("");
//   const [timeLeft, setTimeLeft] = useState(0);
//   const [showPopup, setShowPopup] = useState(false);
//   const [popupMsg, setPopupMsg] = useState("");

//   // Fetch item from backend
//   const fetchItem = async () => {
//     try {
//       const res = await fetch(`http://localhost:9000/api/v1/item/${id}`, {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         credentials: "include",
//       });
//       const data = await res.json();
//       if (data.success) {
//         setItem(data.item);

//         // Update timeLeft for countdown
//         if (data.item.auctionEnd) {
//           const endTime = new Date(data.item.auctionEnd).getTime();
//           const now = new Date().getTime();
//           setTimeLeft(Math.max(0, Math.floor((endTime - now) / 1000)));
//         }
//       }
//     } catch (err) {
//       console.error("Error fetching item:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchItem();
//     const interval = setInterval(fetchItem, 5000);
//     return () => clearInterval(interval);
//   }, [id]);
    

//   // Socket listeners
//   useEffect(() => {
  
//     socket.on("bidPlaced", (data) => {
//       if (data.itemId === id) {
//         setItem(data.item);
//         setPopupMsg("A new bid has been placed!");
//         setShowPopup(true);
//         socket.emit("placedITEM", id);
//       }
//     });

   
//     socket.on("auctionClosed", (data) => {
//       if (data.itemId === id) {
//         setItem(data.item);
//         setPopupMsg("Auction has been closed!");
//         setShowPopup(true);
//       }
//     });

 
//     socket.on("itemReset", (data) => {
//       if (data.itemId === id) {
//         setItem(data.item);
//         setPopupMsg("Auction has been reset!");
//         setShowPopup(true);
//       }
//     });

//     return () => {
//       socket.off("bidPlaced");
//       socket.off("auctionClosed");
//       socket.off("itemReset");
//     };
//   }, [id]);








//   // Countdown timer
//   useEffect(() => {
//     if (!timeLeft) return;
//     const timer = setInterval(() => {
//       setTimeLeft((prev) => {
//         if (prev <= 1) {
//           clearInterval(timer);
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);
//     return () => clearInterval(timer);
//   }, [timeLeft]);

//   // Place a bid
//   const handlePlaceBid = async () => {
//     try {
//       const res = await fetch(`http://localhost:9000/api/v1/item/${id}/bid`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         credentials: "include",
//         body: JSON.stringify({ amount: bidAmount }),
//       });

//       const data = await res.json();

//       if (data.success) {
//         setBidAmount("");
//         setPopupMsg("Your bid has been placed successfully!");
//         setShowPopup(true);
//         // fetchItem(); // Refresh item for all users
//       } else {
//         setPopupMsg(data.message || "Failed to place bid");
//         setShowPopup(true);
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   if (loading) return <p>Loading...</p>;
//   if (!item) return <p>Item not found</p>;

//   const highestBid = item.bids?.length ? Math.max(...item.bids.map((b) => b.amount)) : item.price;

//   const itemBidded = item.bids?.length > 0;

  
//   const userHasBid = item.bids?.some((b) => b.user?._id === user?._id);

//   const auctionClosed = timeLeft <= 0 || item.status !== "live";

//   const itemHasBid = item.bids?.length > 0;

//   return (
//     <div className="p-6 max-w-4xl mx-auto bg-white shadow-md rounded-lg flex gap-6">
    
//       <div className="flex-1">
//         {item.image && <img src={item.image} alt={item.itemName} className="w-full h-64 object-cover rounded-md mb-4" />}
//         <h1 className="text-2xl font-bold mb-2">{item.itemName}</h1>
//         <p className="text-green-600 text-xl font-semibold mb-2">₹{item.price}</p>
//         <p className="text-gray-600">Quantity: {item.quantity}</p>
//         <p className="text-gray-600">Created At: {new Date(item.createdAt).toLocaleString()}</p>
//         <p className="text-gray-600">Auction Ends At: {new Date(item?.auctionEnd).toLocaleString()}</p>
//         <p className="text-gray-600">Status: {item.status}</p>

//         {item.status === "live" && (
//           <React.Fragment>
//             <p className="text-gray-500 text-sm mt-2">
//               Time Left: {Math.floor(timeLeft / 3600)}h {Math.floor((timeLeft % 3600) / 60)}m {timeLeft % 60}s
//             </p>

//             {/* Input disabled if user already bid */}
//             <input
//               type="number"
//               value={bidAmount}
//               onChange={(e) => setBidAmount(e.target.value)}
//               placeholder="Enter your bid"
//               className="mt-2 p-2 border rounded w-full"
//               // disabled={userHasBid || auctionClosed}
//               disabled={itemHasBid}

//             />

//             {/* Place Bid button always visible */}
//             {/* <button
              
//                onClick={() => {
//                  if (itemHasBid) return; 
//                  handlePlaceBid();
//                   }}
//                  disabled={itemHasBid}
//               className="mt-2 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
//             >
//               Place Bid
//             </button>   */}




//             <div className="flex gap-2 mt-2">
//   {/* Place Bid */}
//   <button
//     onClick={handlePlaceBid}
//     disabled={itemHasBid || auctionClosed}
//     className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
//   >
//     Place Bid
//   </button>

//   {/* Reset Auction */}
//   <button
//     // onClick={handleResetAuction}
//     className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
//   >
//     Reset
//   </button>
// </div>


//             <p className="mt-2">Highest Bid: ₹{highestBid}</p>
//           </React.Fragment>
//         )}

//         {showPopup && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//             <div className="bg-white p-6 rounded shadow-lg max-w-sm w-full text-center">
//               <h2 className="text-xl font-bold mb-4">{popupMsg}</h2>
//               <button
//                 onClick={() => setShowPopup(false)}
//                 className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         )}

//         {item.status === "sold" && <p className="mt-4 font-bold text-lg">Winner: {item.winner?.fullname}</p>}

//         <button
//           onClick={() => navigate("/allItems")}
//           className="mt-6 w-full bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600"
//         >
//           Back to Items
//         </button>
//       </div>

//       {/* Right side: bids list */}
//       <div className="w-1/3 bg-gray-50 p-4 rounded-lg overflow-y-auto max-h-[500px]">
//         <h2 className="text-lg font-bold mb-2">Bids</h2>
//         {item.bids?.length ? (
//           <ul>
//             {item.bids.map((b, index) => (
//               <li key={index} className="flex justify-between border-b py-2">
//                 <span>{b.user?.fullname || "Unknown"}</span>
//                 <span>₹{b.amount}</span>
//               </li>
//             ))}
//           </ul>
//         ) : (
//           <p>No bids yet</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ItemDescription;

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import socket from "./socket";

const ItemDescription = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useSelector((store) => store.auth);

  const [item, setItem] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMsg, setPopupMsg] = useState("");
  const [bidAmount, setBidAmount] = useState("");

  // Join room for this item
  useEffect(() => {
    socket.emit("joinItemRoom", id);

     socket.emit("getItem", { itemId: id });

  socket.on("itemData", (data) => {
    if (data.itemId === id) {
      setItem(data.item);
    }
  });

    socket.on("itemUpdated", (data) => {
      if (data.itemId === id) {
        setItem(data.item);
        setPopupMsg(data.message || "Item updated!");
        setShowPopup(true);
      }
    });

    return () => {
      socket.emit("leaveItemRoom", id);
      socket.off("itemUpdated");
    };
  }, [id]);

  // Countdown timer
  useEffect(() => {
    if (!item?.auctionEnd) return;
    const endTime = new Date(item.auctionEnd).getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = Math.max(0, Math.floor((endTime - now) / 1000));
      setTimeLeft(diff);
    }, 1000);

    return () => clearInterval(timer);
  }, [item?.auctionEnd]);

  // Emit bid via socket
  const handlePlaceBid = () => {
    if (!bidAmount || bidAmount <= 0) return;
    socket.emit("placeBid", { itemId: id, userId: user._id, amount: bidAmount });
    setBidAmount("");
  };

  // Emit reset via socket
  const handleResetAuction = () => {
    socket.emit("resetAuction", { itemId: id });
  };

  if (!item) return <p>Loading...</p>;

  const highestBid = item.bids?.length
    ? Math.max(...item.bids.map((b) => b.amount))
    : item.price;

  const auctionClosed = timeLeft <= 0 || item.status !== "live";

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white shadow-md rounded-lg flex gap-6">
      <div className="flex-1">
        {item.image && <img src={item.image} alt={item.itemName} className="w-full h-64 object-cover rounded-md mb-4" />}
        <h1 className="text-2xl font-bold mb-2">{item.itemName}</h1>
        <p className="text-green-600 text-xl font-semibold mb-2">₹{item.price}</p>
        <p className="text-gray-600">Status: {item.status}</p>
        {item.status === "live" && (
          <>
            <p className="text-gray-500 text-sm mt-2">
              Time Left: {Math.floor(timeLeft / 3600)}h {Math.floor((timeLeft % 3600) / 60)}m {timeLeft % 60}s
            </p>

            <div className="flex gap-2 mt-2">
              <input
                type="number"
                value={bidAmount}
                onChange={(e) => setBidAmount(e.target.value)}
                placeholder="Enter your bid"
                className="flex-1 p-2 border rounded"
                disabled={auctionClosed || item.bids?.length > 0}
              />
              <button
                onClick={handlePlaceBid}
                disabled={auctionClosed || item.bids?.length > 0}
                className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
              >
                Place Bid
              </button>
              <button
                onClick={handleResetAuction}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Reset
              </button>
            </div>

            <p className="mt-2">Highest Bid: ₹{highestBid}</p>
          </>
        )}

        {item.status === "sold" && <p className="mt-4 font-bold text-lg">Winner: {item.winner?.fullname}</p>}

        {showPopup && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded shadow-lg max-w-sm w-full text-center">
              <h2 className="text-xl font-bold mb-4">{popupMsg}</h2>
              <button
                onClick={() => setShowPopup(false)}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Close
              </button>
            </div>
          </div>
        )}

        <button
          onClick={() => navigate("/allItems")}
          className="mt-6 w-full bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600"
        >
          Back to Items
        </button>
      </div>

      {/* Right side: bids list */}
      <div className="w-1/3 bg-gray-50 p-4 rounded-lg overflow-y-auto max-h-[500px]">
        <h2 className="text-lg font-bold mb-2">Bids</h2>
        {item.bids?.length ? (
          <ul>
            {item.bids.map((b, index) => (
              <li key={index} className="flex justify-between border-b py-2">
                <span>{b.user?.fullname || "Unknown"}</span>
                <span>₹{b.amount}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>No bids yet</p>
        )}
      </div>
    </div>
  );
};

export default ItemDescription;





