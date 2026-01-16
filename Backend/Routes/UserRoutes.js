import express from "express";

import { registerUser, loginUser,userProfile, updateProfile, deleteUser, getPublicProducts, getCartItemsByID } from "../Controllers/UserController.js";
import { userMiddleware } from "../Middleware/UserMiddleware.js";

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/', getPublicProducts);

router.get('/cart/:user_id',getCartItemsByID);
router.get('/profile', userMiddleware, userProfile);
router.put('/profile', userMiddleware, updateProfile);
router.delete('/:id', userMiddleware, deleteUser);

export default router;
