import express from "express";

import { getAllCategory, getCategoryById, createCategory, updateCategory, deleteCategory } from "../Controllers/CategoryController.js";
import { adminMiddleware } from "../Middleware/AdminMiddleware.js";

const router = express.Router();

router.get('/', getAllCategory);
router.get('/:id', getCategoryById);
router.post('/', adminMiddleware,createCategory);
router.put('/:id', adminMiddleware,updateCategory);
router.delete('/:id',adminMiddleware, deleteCategory);

export default router;