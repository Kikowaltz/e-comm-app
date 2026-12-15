import express from "express";
import multer from "multer";
import { 
    getProducts, 
    getNewAndFeaturedProducts, 
    createProduct, 
    updateProduct, 
    getProductById, 
    deleteProduct, 
    validateProductId 
} from "../controllers/productController.js";
import { protect, admin } from "../middleware/authMiddleware.js";
import fs from "fs";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Make sure an empty folder named 'uploads' exists in your backend root directory
  },
  filename: (req, file, cb) => {
    // Generates a unique filename using a timestamp to prevent overwriting files with identical names
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB Maximum File Size Limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      // Passes an error flag back if a non-image file is sent
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

const router = express.Router();

router.get('/get/new-and-featured', getNewAndFeaturedProducts); // 👈 Added here (must be before /get/:id)
// Product routes
router.get('/get', getProducts);
router.get('/get/:id', validateProductId, getProductById);

router.post('/post', protect, admin, upload.single('image'), createProduct);
router.patch('/update/:id', protect, admin, validateProductId, upload.single('image'), updateProduct);
router.delete('/delete/:id', protect, admin, validateProductId, deleteProduct);

export default router;