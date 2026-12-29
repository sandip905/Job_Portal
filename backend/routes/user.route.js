import express from "express";
import {
    register,
    login,
    logout,
    getCurrentUser,
    updateProfile,
    getSavedJobs,
    saveJob,
    removeSavedJob
} from "../controllers/user.controller.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import singleUpload, { profileUpload } from "../middlewares/multer.js";


const router = express.Router();

router.route("/register").post(singleUpload,register);
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/me").get(isAuthenticated, getCurrentUser);
router.route("/profile/update").post(isAuthenticated,profileUpload,updateProfile);
router.route("/saved-jobs").get(isAuthenticated, getSavedJobs);
router.route("/saved-jobs/:id").post(isAuthenticated, saveJob).delete(isAuthenticated, removeSavedJob);

export default router;