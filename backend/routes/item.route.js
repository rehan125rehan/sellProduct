// import express from "express";
// import {
//   createItem,
//   getAllItems,
//   getItemById,
//   // placeBid,
//   closeAuction,
//   // resetItem
// } from "../controllers/item.controller.js";
// import isAuthenticated from "../middlewares/isAuthenticated.js";

// import { singleUpload } from "../middlewares/multer.js";

// const router = express.Router();
// router.route("/create").post(isAuthenticated, createItem);
// router.route("/all").get(getAllItems);
// router.route("/:id").get(getItemById);
// // router.route("/:id/bid").post(isAuthenticated, placeBid);
// router.route("/:id/close").post(isAuthenticated, closeAuction);
// // router.post("/:id/reset", isAuthenticated, resetItem);
// export default router;




// backend/routes/item.route.js
import express from "express";
import {
  createItem,
  getAllItems,
  getItemById,
  closeAuction,
 
} from "../controllers/item.controller.js";

import isAuthenticated from "../middlewares/isAuthenticated.js";
import { singleUpload } from "../middlewares/multer.js";

const router = express.Router();
router.route("/create").post(isAuthenticated, createItem);
router.route("/all").get(getAllItems);
router.route("/:id").get(getItemById);
router.route("/:id/close").post(isAuthenticated, closeAuction);

export default router;
