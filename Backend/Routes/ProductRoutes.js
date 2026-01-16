import express from "express";
import { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct, searchProduct } from "../Controllers/ProductController.js";
import { adminMiddleware } from "../Middleware/AdminMiddleware.js";

const router = express.Router();

router.get('/', getAllProducts);
router.get('/search', searchProduct);
router.get('/:id', getProductById);
router.post('/', adminMiddleware, createProduct);
router.put('/:id', adminMiddleware, updateProduct);
router.delete('/:id', adminMiddleware, deleteProduct);


export default router;