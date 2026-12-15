import Order from "../models/order.js";
import Cart from "../models/cart.js";
import Product from "../models/product.js";

export const createOrder = async (req, res) => {
    try {
        const { shippingAddress, items } = req.body;

        const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
        if (!cart || cart.items.length === 0) {
            return res.status(404).json({
                message: 'Cart is Empty'
            });
        }

        let itemsToOrder = cart.items;
        if (items && items.length > 0) {
            itemsToOrder = cart.items.filter((cartItem) =>
                items.some((sel) => sel.productId === cartItem.product._id.toString() && sel.size === cartItem.size)
            );
        }
        if (itemsToOrder.length === 0) {
            return res.status(400).json({ message: 'No matching items found in cart' });
        }

        // FIXED: Maps both 'image' and 'imageUrl' fallback variables safely to support old and new versions
        const orderItems = itemsToOrder.map((item) => ({
            product: item.product._id,
            name: item.product.name,
            size: item.size,
            quantity: item.quantity,
            price: item.product.price,
            image: item.product.image,
            imageUrl: item.product.image
        }));

        const totalPrice = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const order = await Order.create({
            user: req.user._id,
            items: orderItems,
            shippingAddress,
            totalPrice
        });

        cart.items = cart.items.filter((cartItem) =>
            !itemsToOrder.some((ordered) =>
                ordered.product._id.toString() === cartItem.product._id.toString() && ordered.size === cartItem.size)
        );

        await cart.save();
        res.status(201).json(order);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

export const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id })
        .populate('items.product', 'imageUrl')
        .sort({ createdAt: -1 });;
        res.json(orders);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({
            message: 'Order not found'
        });
        if (order.user.toString() !== req.user._id.toString() && !req.user.isAdmin)
            return res.status(403).json({
                message: 'Not Authorized to view this order'
            });

        res.json(order);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ 
            message: error.message 
        });
    }
};

export const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({
            message: 'Order not Found'
        });

        if (status === 'shipped' && order.status !== 'shipped') {
            for (const item of order.items) {
                const product = await Product.findById(item.product);
                if (!product) continue;

                const sizeEntry = product.sizes.find((s) => s.size === item.size);
                if (sizeEntry) {
                    sizeEntry.stock = Math.max(0, sizeEntry.stock - item.quantity);
                    await product.save();
                }
            }
        }

        order.status = status;
        if (status === 'paid') {
            order.isPaid = true;
            order.paidAt = new Date();
        }

        await order.save();
        res.json(order);
    } catch (error) {
        res.status(400).json({ 
            message: error.message 
        });
    }
};

export const cancelMyOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ message: 'Order not found' });

        if (order.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized to cancel this order' });
        }

        if (order.status !== 'pending') {
            return res.status(400).json({ message: 'Only pending orders can be cancelled' });
        }

        order.status = 'cancelled';
        await order.save();
        res.json(order);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
