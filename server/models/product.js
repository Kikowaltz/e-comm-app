import mongoose from "mongoose";


//sizes schema
const sizeSchema = new mongoose.Schema({
  size: { type: String, required: true },   // e.g. 'S', 'M', 'L', 'XL'
  stock: { type: Number, required: true, default: 0 },
}, { _id: false });



//product schema
const productSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String 
    },
    price: { 
        type: Number, 
        required: true 
    },
    imageUrl: { 
        type: String 
    },
    category: { 
        type: String, 
        required: true 
    }, // e.g., "Shoes", "Tablet"
    section: { 
        type: String, 
        required: true 
    },
    categoryBySports: {
        type: String,
    // Fix 1: Properly separated string array
        enum: [
        // Original options
        "Basketball", "Running", "Fashion", 
        // General Sports & Athletics
        "Training", "Gym", "Crossfit", "Walking", "Track & Field",
        // Field & Court Sports
        "Soccer", "Football", "Tennis", "Badminton", "Volleyball", "Baseball",
        // Outdoor & Adventure
        "Hiking", "Trail Running", "Climbing", "Trekking",
        // Board & Action Sports
        "Skateboarding", "Golf", "Cycling"
    ],  
    // Fix 2: Only required if the category is footwear
        required: function() {
        return this.category === "Shoes & Footwear";
        }
    },
    collectionType: { 
        type: String, 
        required: true, 
        enum: ["Men", "Women", "Kids",  "Electronics"] 
    },
    sizes: 
       [sizeSchema]
}, 
    { 
    timestamps: true 
    }
);

export default mongoose.model('Product', productSchema);