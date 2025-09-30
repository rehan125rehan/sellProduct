
// import express from "express";
// import cookieParser from "cookie-parser";
// import cors from "cors";
// import dotenv from "dotenv";
// import connectDB from "./utils/db.js";
// import userRoute from "./routes/user.route.js";
// import itemRoute from "./routes/item.route.js";

// dotenv.config({});

// const app = express();

// connectDB();
// // middleware
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());
// const corsOptions = {
//   origin: 'http://localhost:5173',
//   credentials: true
// }

// app.use(cors(corsOptions));


// const PORT = process.env.PORT || 3000;


// // api's
// app.use("/api/v1/user", userRoute);
// app.use("/api/v1/item", itemRoute);


// app.listen(PORT, () => {
//   console.log(`Server running at port ${PORT}`);
// })


// server.js (backend entrypoint)
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js";
import itemRoute from "./routes/item.route.js";
import http from "http";
import { Server } from "socket.io";
import { Item } from './models/item.model.js';


dotenv.config({});

const app = express();
connectDB();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
const corsOptions = {
  origin: "http://localhost:5173",
  credentials: true,
};
app.use(cors(corsOptions));

app.use("/api/v1/user", userRoute);
app.use("/api/v1/item", itemRoute);

const PORT = process.env.PORT || 3000;


const server = http.createServer(app);


export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});


// io.on("connection", (socket) => {
//   console.log("A user connected:", socket.id);

//   socket.on("disconnect", () => {
//     console.log("User disconnected:", socket.id);
//   });
// });


io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

 
  socket.on("joinItemRoom", (itemId) => {
    socket.join(itemId);
  });

  socket.on("leaveItemRoom", (itemId) => {
    socket.leave(itemId);
  });
  



     socket.on("getItem", async ({ itemId }) => {
    const item = await Item.findById(itemId).populate("bids.user", "fullname").populate("winner", "fullname");
    socket.emit("itemData", { itemId, item });
  });

  socket.on("joinAllItemsRoom", () => {
    socket.join("allItemsRoom");
  });

  socket.on("leaveAllItemsRoom", () => {
    socket.leave("allItemsRoom");
  }); 

  
  // Send all items
  socket.on("getAllItems", async () => {
    try {
      const items = await Item.find()
        .populate("bids.user", "fullname")
        .populate("winner", "fullname");
      socket.emit("allItemsData", items);
    } catch (err) {
      console.error("Error fetching all items:", err);
    }
  });



  // Place a bid
  socket.on("placeBid", async ({ itemId, userId, amount }) => {
    try {
     if(!itemId){
      res.status(400).json({ message: "Item ID is required", success: false });
      return;
     }

     if(!userId){
      res.status(400).json({ message: "User ID is required", success: false });
      return;
     }  

     if(!amount){
      res.status(400).json({ message: "Bid amount is required", success: false });
      return; 
     }

      const item = await Item.findById(itemId).populate("bids.user", "fullname");
      if (!item) return;

      
      if (item.bids.length > 0) return;

      item.bids.push({ user: userId, amount });
      await item.save();

      io.to(itemId).emit("itemUpdated", { itemId, item, message: "New bid placed!" });
    } catch (err) {
      console.error("Error placing bid:", err);
    }
  });

  // Reset auction
  socket.on("resetAuction", async ({ itemId }) => {
    try {
      const item = await Item.findById(itemId);
      if (!item) return;

      item.bids = [];
      item.status = "live";
      item.auctionEnd = new Date(Date.now() + 24 * 60 * 60 * 1000);
      await item.save();

      io.to(itemId).emit("itemUpdated", { itemId, item, message: "Auction reset!" });
    } catch (err) {
      console.error("Error resetting auction:", err);
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

app.set("socketio", io);

server.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
});