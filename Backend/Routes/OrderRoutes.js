import express from "express";

import {addToCart,getCart,updateCartItem,deleteCartItem,placeOrder,getUserOrder, getOrderDetails} from "../Controllers/OrderController.js";
import { userMiddleware} from "../Middleware/UserMiddleware.js";
const router = express.Router();

router.post("/cart", userMiddleware, addToCart);
router.get("/cart", userMiddleware, getCart);
router.put("/cart/:id", userMiddleware, updateCartItem);
router.delete("/cart/:id", userMiddleware, deleteCartItem);
router.post("/orders", userMiddleware, placeOrder);
router.get("/orders", userMiddleware, getUserOrder);
router.get("/orders/:id",userMiddleware,  getOrderDetails);

export default router;