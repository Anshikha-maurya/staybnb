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
import { createListing, deleteImageFromCloudinary, filterByCategory, findCategory, findLocation, getAllListing, getListingById, updateListingById } from "../controller/listingController.js";
// import upload from "../middlewares/multerMiddleware.js";
import upload from "../middleware/multerMiddleware.js";
import { createBooking, searchListings } from "../controller/bookingController.js";
import { autherize, authMiddleware } from "../middleware/authMiddleware.js";
import { getUserRatingById, listingRating, getRating } from "../controller/ratingController.js";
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
router.post("/createListing",authMiddleware,autherize("admin","host"), upload.array("images",5), createListing);
router.delete("/deletedImages/:id", authMiddleware,autherize("admin","host"),deleteImageFromCloudinary);
router.get("/getAll",getAllListing);
router.get("/getlisting/:id",authMiddleware,autherize("admin","host","guest"),getListingById);
router.put("/updateListing/:id", authMiddleware,autherize("admin","host"),upload.array("images", 5),updateListingById);
router.get("/findByCategory",authMiddleware,autherize("admin","host","guest"),filterByCategory);
router.get("/category",findCategory);
router.get("/destination",authMiddleware,autherize("admin","host","guest"),findLocation);



// booking router
router.post("/createBooking", authMiddleware,autherize("guest"),createBooking);
router.get("/searchListing",authMiddleware,autherize("guest"),searchListings);




// rating
router.post("/Rating", authMiddleware,autherize("guest"),listingRating);
router.get("/getUserRating/:listingId", authMiddleware,autherize("guest"), getUserRatingById);
router.get("/getAverageRating/:listingId", authMiddleware,autherize("admin","host","guest"),getRating);

export default router;
