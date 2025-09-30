

import { Item } from "../models/item.model.js";





export const createItem = async (req, res) => {

  let itemName = req.body.itemName || "";
  let price = req.body.price;
  let quantity = req.body.quantity || 1;
  // let auctionStart = req.body.auctionStart;
  // let auctionEnd = req.body.auctionEnd;
  let auctionStart = new Date();

  // Auction should end after 5 minutes
  let auctionEnd = new Date(auctionStart.getTime() + 60 * 60 * 1000);
  console.log("auctionStart", auctionStart);
  console.log("auctionEnd", auctionEnd);
  let file = req.body.image;
  // console.log("file", req.body);
  try {



    if (!itemName || !price || !auctionStart || !auctionEnd) {
      return res.status(400).json({ message: "All fields are required", success: false });
    }

    const item = await Item.create({
      itemName, price, quantity, auctionStart, auctionEnd, status: "live", image: file
    });

    res.status(201).json({ message: "Item created successfully", item, success: true });
  } catch (error) {
    console.error("Error in createItem:", error);
    res.status(500).json({ message: "Server error", error, success: false });
  }
};




export const getAllItems = async (req, res) => {
  try {
    const items = await Item.find().populate("winner", "fullname email _id").populate("bids.user", "fullname email _id");
    res.status(200).json({ items, success: true });
  } catch (error) {
    res.status(500).json({ message: "Server error", error, success: false });
  }
};







// changed version 1
export const getItemById = async (req, res) => {
  if (!req.params.id) {
    return res.status(400).json({ message: "Item ID is required", success: false });
  }
  console.log("User ID from middleware:", req.params.id);
  try {
    const item = await Item.findById(req.params.id)
      .populate("bids.user", "fullname email")
      .populate("winner", "fullname email");
    // console.log("Fetched item:", item);
    if (!item) {
      return res.status(404).json({ message: "Item not found", success: false });
    }


    let userHasBid = false;
    if (req.id) {
      userHasBid = item.bids.some(
        (b) => b.user._id.toString() === req.id.toString()
      );
    }

    res.status(200).json({ item, userHasBid, success: true });
  } catch (error) {
    res.status(500).json({ message: "Server error", error, success: false });
  }
};


export const closeAuction = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Item.findById(id).populate("bids.user", "fullname email");

    // console.log("reham", item.winner);
    if (!item) return res.status(404).json({ message: "Item not found", success: false });

    if (item.status !== "live") {
      return res.status(400).json({ message: "Auction already closed", success: false });
    }

    if (item.bids.length > 0) {
      const highestBid = item.bids.reduce((max, b) => b.amount > max.amount ? b : max, item.bids[0]);
      // item.winner = highestBid.user;



      item.winner = highestBid.user;
      item.status = "sold";
    }
    else {
      item.status = "expired";
    }

    await item.save();
    

    //  Emit socket event to all clients  
      const io = req.app.get("socketio");
     io.emit("auctionClosed", { itemId: item._id, item });


    res.status(200).json({ message: "Auction closed", item, success: true });
  } catch (error) {
    res.status(500).json({ message: "Server error", error, success: false });
  }
};




// export const resetItem = async (req, res) => {
//   try {
//     const { id } = req.params;


//     const item = await Item.findById(id);
//     if (!item) {
//       return res.status(404).json({ success: false, message: "Item not found" });
//     }
//     item.bids = []; 
//     item.status = "live"; 
//     item.auctionEnd = new Date(Date.now() + 24 * 60 * 60 * 1000); 
//     await item.save();
   

//     //  Emit socket event to all clients
//       const io = req.app.get("socketio");
//     io.emit("itemReset", { itemId: item._id, item });

//     return res.status(200).json({ success: true, item, message: "Item has been reset successfully" });
//   } catch (err) {
//     console.error("Error resetting item:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };