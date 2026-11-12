import express from "express";
import {
  createUser,
  deleteAllUser,
  deleteById,
  getAllUser,
  getUserById,
  updateUser,
} from "../controller/userController.js";
import { login } from "../controller/loginController.js";
import { createListing, deleteImageFromCloudinary, getAllListing, getListingById, updateListingById } from "../controller/listingController.js";
// import upload from "../middlewares/multerMiddleware.js";
import upload from "../middleware/multerMiddleware.js";
import { createBooking } from "../controller/bookingController.js";
// import { authMiddleware } from "../middleware/authMiddleware.js";
const router = express.Router();

router.post("/createUser", createUser);
router.post("/login", login);
router.get("/getAllUser", getAllUser);
router.get("/getUserById/:id", getUserById);
router.delete("/deleteAll", deleteAllUser);
// router.put("/updateUser/:id",updateUser);
router.put("/updateUser/:id", updateUser);
router.delete("/delete/:id", deleteById);

// listing router
router.post("/createListing", upload.array("images",5), createListing);
router.delete("/deletedImages/:id",deleteImageFromCloudinary);
router.get("/getAll",getAllListing);
router.get("/getlisting/:id",getListingById);
router.put("/updateListing/:id", upload.array("images", 5),updateListingById);



// booking router
router.post("/createBooking", createBooking);

export default router;
