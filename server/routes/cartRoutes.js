import express from "express";
import { getCart, addToCart, updateCartItem, removeFromCart } from "../controllers/cartController.js";
import { protect } from "../middleware/authMiddleware.js";


const router = express.Router();

router.get('/get', protect, getCart);
router.post('/post', protect, addToCart);
router.patch('/update', protect, updateCartItem);
router.delete('/delete', protect, removeFromCart);

export default router;