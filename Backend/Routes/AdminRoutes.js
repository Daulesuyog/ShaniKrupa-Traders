import express from "express";

import { getAdminStats, registerAdmin, loginAdmin, getAllUsers, getAllOrders,getAllInquiries ,getAllProducts, getAllAdmin, deleteAdmin} from "../Controllers/AdminController.js";
import { adminMiddleware } from "../Middleware/AdminMiddleware.js";

const router = express.Router();

router.get('/', adminMiddleware, getAllAdmin);
router.post('/register', registerAdmin);
router.post('/login', loginAdmin);
router.get('/stats', adminMiddleware, getAdminStats);
router.get('/users', adminMiddleware, getAllUsers);
router.get('/orders', adminMiddleware, getAllOrders);
router.get('/products', adminMiddleware,getAllProducts);
router.get('/inquiries', adminMiddleware,getAllInquiries);
router.delete('/:id', adminMiddleware, deleteAdmin);

export default router;