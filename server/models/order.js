import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name: {
        type: String,
        required: true,
    },
    size: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    }
},
{ _id: false }
);

const orderSchema = new mongoose.Schema ({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [orderItemSchema],
    shippingAddress: {
        address: { type: String, required: true },
        city: { type: String, required: true },
        postalCode: { type: Number, required: true },
        contactNumber: {type: Number, required: true}
        },
    totalPrice: { 
        type: Number, 
        required: true 
    },
    status: {
        type: String,
        enum: ['pending', 'paid', 'shipped', 'delivered', 'cancelled'],
        default: 'pending'
    }, 
    isPaid: { type: Boolean, default: false },
    paidAt: { type: Date },
}, 
{ timestamps: true }
);
export default mongoose.models.Order || mongoose.model('Order', orderSchema);