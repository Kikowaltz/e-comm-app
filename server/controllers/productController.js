import Product from "../models/product.js";
import mongoose from "mongoose";
import sharp from "sharp";
import path from "path";
import fs from "fs";

// Helper function to handle Sharp image optimization reuse cleanly
const processImage = async (file) => {
    const originalPath = file.path;
    const processedFilename = `processed-${Date.now()}.webp`;
    const outputPath = path.join('uploads', processedFilename);

    // Auto-rotate mobile photos, bound box constraints to 800x800, compress to lightweight webp
    await sharp(originalPath)
        .rotate()
        .resize(800, 800, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(outputPath);

    // Synchronously purge the temporary uncompressed original upload payload to clear disk space
    if (fs.existsSync(originalPath)) {
        fs.unlinkSync(originalPath);
    }

    return `/uploads/${processedFilename}`;
};

// Helper function to safely delete files from disk when products change or are removed
const deleteDiskFile = (relativeImageUrl) => {
    if (!relativeImageUrl) return;
    // Remap relative web path back into a strict system directory string path
    const systemFilePath = path.join(process.cwd(), relativeImageUrl);
    if (fs.existsSync(systemFilePath)) {
        fs.unlinkSync(systemFilePath);
    }
};

export const validateProductId = (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: 'Invalid ID format' });
    }
    next(); 
};

// Getting all products
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get New & Featured products automatically based on the last 30 days
export const getNewAndFeaturedProducts = async (req, res) => {
    try {
        const thirtyDaysAgo = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
        // Fetch products created within the last 30 days, sorted by newest first
        const products = await Product.find({
            createdAt: { $gte: thirtyDaysAgo }
        }).sort({ createdAt: -1 });

        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Creating a product
export const createProduct = async (req, res) => {
    try {
        const productData = { ...req.body };
        
        if (req.file) {
            productData.imageUrl = await processImage(req.file);
        }

        if (productData.sizes && typeof productData.sizes === 'string') {
            try {
                productData.sizes = JSON.parse(productData.sizes);
            } catch (err) {
                return res.status(400).json({ message: "Invalid JSON format for sizes array." });
            }
        }
        
        const product = await Product.create(productData);
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Finding a specific product
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Updating a product (🔥 FIXED FOR PERSISTENT IMAGES)
export const updateProduct = async (req, res) => {
  try {

    const updateData = { ...req.body };

    if (updateData.sizes && typeof updateData.sizes === 'string') {
        try {
            updateData.sizes = JSON.parse(updateData.sizes);
        } catch (err) {
            return res.status(400).json({ message: "Invalid JSON format for sizes array." });
        }
    }

    // 1. Fetch current product state before applying modifications
    const trackingProduct = await Product.findById(req.params.id);
    if (!trackingProduct) {
        return res.status(404).json({ message: 'Product not found' });
    }

    if (req.file) {
        // If a fresh image is supplied, wipe the old one from server storage
        if (trackingProduct.imageUrl) {
            deleteDiskFile(trackingProduct.imageUrl);
        }
        // Save the fresh compressed path string reference
        updateData.imageUrl = await processImage(req.file);
    } else {
        // 🔥 FIXED: If no new file is uploaded, preserve the current image link string!
        updateData.imageUrl = trackingProduct.imageUrl;
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updateData, {
      returnDocument: 'after', // Sends back modified object state data layout directly
      runValidators: true,
    });
    
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Deleting a product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    if (product.imageUrl) {
        deleteDiskFile(product.imageUrl);
    }

    await product.deleteOne(); 
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
