import express from "express";
import { getAllInquiries, createInquiry, updateInquiryStatus,deleteInquiry } from "../Controllers/InquiryController.js";
import { adminMiddleware } from "../Middleware/AdminMiddleware.js";

const router = express.Router();

router.get('/', getAllInquiries);
router.post('/', adminMiddleware,createInquiry);
router.put('/:id', adminMiddleware,updateInquiryStatus);
router.delete('/:id',adminMiddleware, deleteInquiry);

export default router;
