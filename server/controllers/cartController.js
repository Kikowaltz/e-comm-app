import Cart from "../models/cart.js";

// Get the logged-in user's cart
export const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
        res.json(cart || { user: req.user._id, items: [] });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Add an item (or increase quantity if it already exists)
export const addToCart = async (req, res) => {
    try {
        const { productId, size, quantity } = req.body;

        let cart = await Cart.findOne({ user: req.user._id });
        if(!cart){
            cart = await Cart.create({ user: req.user._id, items: [] });
        }

        const existingItem = cart.items.find((item) => 
            item.product.toString() === productId && item.size === size);

        if(existingItem){
            existingItem.quantity += quantity;
            }else{
                cart.items.push({ product: productId, size, quantity });
            }
            await cart.save();
        res.status(201).json(cart);
    } catch (error) {
        res.status(400).json({ 
            message: error.message 
        });
    }
};

export const updateCartItem = async (req, res) => {
    try {
        const { productId, size, quantity } = req.body;

        const cart = await Cart.findOne({ user: req.user._id });
        if(!cart) return res.status(404).json({
            message: 'Cart not found'
        });

        const item = cart.items.find((item) =>
        item.product.toString() === productId && item.size === size);
        if(!item) return res.status(404).json({
            message: 'Item not in cart'
        });

        item.quantity = quantity;
        await cart.save();
        res.json(cart);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

export const removeFromCart = async (req, res) => {
    try {
        const {productId, size } = req.body;

        const cart = await Cart.findOne({ user: req.user._id });
        if(!cart) return res.status(404).json({
            message: 'Cart not found'
        });

        cart.items = cart.items.filter((item) => 
        !(item.product.toString() === productId && item.size === size));

        await cart.save();
        res.json(cart);
    } catch (error) {
        res.status(400).json({ 
            message: error.message 
        });
    }
};