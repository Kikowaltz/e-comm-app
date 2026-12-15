import mongoose from "mongoose";

//cart item schema
const cartItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Product', 
        required: true
    },
    size: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        default: 1
    }
},
{ _id: false }
);

//cart items schema with user
const cartSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true,
        unique: true
    },
    items: 
        [cartItemSchema]
},
{ timestamps: true }
);

export default mongoose.models.Cart || mongoose.model('Cart', cartSchema);