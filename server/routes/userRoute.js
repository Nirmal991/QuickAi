import express from 'express';
import { getPublishedCreations, getUserCreations, toggleLikeCreations } from '../controller/userController.js';
import { auth } from '../middlewares/auth.js';

const userRouter = express.Router();

userRouter.get('/get-user-creations', auth, getUserCreations);
userRouter.get('/get-publish-creations', auth, getPublishedCreations);
userRouter.post('/get-like-creation', auth, toggleLikeCreations);

export default userRouter;