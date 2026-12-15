import express from 'express';
import { createOrder, getMyOrders, getAllOrders, getOrderById, updateOrderStatus, cancelMyOrder } from '../controllers/orderController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/my-orders', protect, getMyOrders);
router.patch('/:id/cancel', protect, cancelMyOrder);
router.get('/all', protect, admin, getAllOrders);
router.get('/:id', protect, getOrderById);
router.patch('/:id/status', protect, admin, updateOrderStatus);

export default router;