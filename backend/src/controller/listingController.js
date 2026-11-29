import listing from "../model/listingModel.js";
import cloudinary from "../../utils/cloudinary.js";
import fs from "fs";
import user from "../model/userModel.js";

// export async function createListing(req, res) {
//   try {
//     // console.log("FILE:", req.file);
//     // console.log("BODY:", req.body);

//     const { path } = req.files;

//     // Upload image to Cloudinary
//     // const result = await cloudinary.uploader.upload(path);
//     const images = [];

// for (const file of req.files) {
//   const result = await cloudinary.uploader.upload(file.path);
//   images.push(result.secure_url);
// }

//     const { title, description, price, location, category, userId } = req.body;

//     // Create listing
//     const newListing = new listing({
//       title,
//       description,
//       price,
//       location,
//       category,
//       owner: userId,
//       images: result.secure_url,
//       cloudinary_id: result.public_id,
//     });

//     // Save listing
//     await newListing.save();

//     // Remove image from local uploads folder
//     fs.unlinkSync(path);

//     res.status(201).json({
//       message: "property listing created successfully",
//       listing: newListing,
//     });
//   } catch (error) {
//     console.log("controller/listingController.js-->()", error);

//     res.status(500).json({
//       message: "error when creating new listing",
//       error: error.message,
//     });
//   }
// }

export async function createListing(req, res) {
  try {
    console.log("FILES:", req.files);
    console.log("BODY:", req.body);

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        message: "Please upload at least one image",
      });
    }

    const images = [];
    const cloudinaryIds = [];

    // Upload multiple images to Cloudinary
    // for (const file of req.files) {
    //   const result = await cloudinary.uploader.upload(file.path);

    //   images.push(result.secure_url);
    //   cloudinaryIds.push(result.public_id);

    //   // Delete local image after successful upload
    //   fs.unlinkSync(file.path);
    // }
    for (const file of req.files) {
      console.log("Uploading:", file.path);

      const result = await cloudinary.uploader.upload(file.path, {
        resource_type: "image",
        timeout: 120000,
      });

      // console.log("Cloudinary Result:", result.secure_url);

      images.push(result.secure_url);
      cloudinaryIds.push(result.public_id);
    }

    const { title, description, price, location, category, userId } = req.body;

    // Create listing
    const newListing = new listing({
      title,
      description,
      price,
      location,
      category,
      owner: userId,
      images: images,
      cloudinary_id: cloudinaryIds,
    });

    await newListing.save();

    return res.status(201).json({
      message: "Property listing created successfully",
      listing: newListing,
    });
  } catch (error) {
    console.log("Create Listing Error:", error);

    return res.status(500).json({
      message: "Error when creating new listing",
      error: error.message,
    });
  }
}

export async function deleteImageFromCloudinary(req, res) {
  try {
    // Find user by id
    let Listing = await listing.findById(req.params.id);
    if (!Listing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }
    // Delete image from cloudinary
    if (Listing.cloudinary_id) {
      await cloudinary.uploader.destroy(Listing.cloudinary_id);
    }
    // Delete user from db
    const ListingImages = await listing.findByIdAndDelete(req.params.id);
    if (ListingImages) {
      return res.status(200).json({
        message: "Listing and Cloudinary image deleted successfully",
      });
    }
    // await Listing.remove();
    res.status(200).json({ message: "Listing and Cloudinary image deleted successfully", ListingImages });
  } catch (error) {
    res.status(500).json({ message: " error when deleteing images from cludinary", error });
  }
}

export async function getAllListing(req, res) {
  try {
    // const Lisitng= await listing.find().populate("owner", "name email");
    const Listing = await listing.find().populate({
      path: "owner",
      select: "username email",
      options: { strictPopulate: false },
    });
    res.status(200).json({ message: "getAll Listing", Listing: Listing });
  } catch (error) {
    console.log("controller/listingController.js/ getAllListing()", error);
    res.status(500).json({
      message: "error when get All listing",
      error: error.message,
    });
  }
}

export async function getListingById(req, res) {
  try {
    // const Lisitng= await listing.find().populate("owner", "name email");
    const Listing = await listing.findById(req.params.id).populate({
      path: "owner",
      select: "username email",
      options: { strictPopulate: false },
    });
    // console.log(Listing)
    if (!Listing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }
    res.status(200).json({ message: "getListingById ", Listing: Listing });
  } catch (error) {
    console.log("controller/listingController.js/ getListingById()", error);
    res.status(500).json({
      message: "error when getListingById",
      error: error.message,
    });
  }
}

export async function updateListingById(req, res) {
  try {
    const Listing = await listing.findById(req.params.id);

    if (!Listing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    const { title, description, price, location, category } = req.body;

    // Update normal listing fields
    Listing.title = title ?? Listing.title;
    Listing.description = description ?? Listing.description;
    Listing.price = price ?? Listing.price;
    Listing.location = location ?? Listing.location;
    Listing.category = category ?? Listing.category;
    const files = req.file;
    // If new image is uploaded
    console.log("Uploaded files:", files);
    console.log("Total images:", files?.length);
    if (req.file) {
      // Upload new image to Cloudinary
      const result = await cloudinary.uploader.upload(req.file.path);

      // Delete old image from Cloudinary
      if (Listing.cloudinary_id) {
        await cloudinary.uploader.destroy(Listing.cloudinary_id);
      }

      // Update image URL and Cloudinary ID
      Listing.images = result.secure_url;
      Listing.cloudinary_id = result.public_id;

      // Remove local image
      fs.unlinkSync(req.file.path);
    }

    await Listing.save();

    const updatedListing = await listing.findById(req.params.id).populate("owner", "username email");

    res.status(200).json({
      message: "Listing updated successfully",
      Listing: updatedListing,
    });
  } catch (error) {
    console.log("updateListingById error:", error);

    res.status(500).json({
      message: "Error updating listing",
      error: error.message,
    });
  }
}

// export async function updateListingById(req, res) {
//   try {
//     const Listing = await listing.findById(req.params.id);

//     if (!Listing) {
//       return res.status(404).json({
//         message: "Listing not found",
//       });
//     }

//     const { title, description, price, location, category } = req.body;

//     // Update normal fields
//     Listing.title = title ?? Listing.title;
//     Listing.description = description ?? Listing.description;
//     Listing.price = price ?? Listing.price;
//     Listing.location = location ?? Listing.location;
//     Listing.category = category ?? Listing.category;

//     // Get multiple uploaded files
//     const files = req.files;

//     console.log("Uploaded files:", files);
//     console.log("Total images:", files?.length);

//     if (files && files.length > 0) {

//       const uploadedImages = [];

//       for (const file of files) {
//         const result = await cloudinary.uploader.upload(file.path);

//         uploadedImages.push({
//           url: result.secure_url,
//           cloudinary_id: result.public_id
//         });

//         // Remove local file
//         fs.unlinkSync(file.path);
//       }

//       // Delete old images from Cloudinary
//       if (Listing.images && Listing.images.length > 0) {
//         for (const image of Listing.images) {
//           if (image.cloudinary_id) {
//             await cloudinary.uploader.destroy(image.cloudinary_id);
//           }
//         }
//       }

//       // Store new images
//       Listing.images = uploadedImages;
//     }

//     await Listing.save();

//     const updatedListing = await listing
//       .findById(req.params.id)
//       .populate("owner", "username email");

//     return res.status(200).json({
//       message: "Listing updated successfully",
//       Listing: updatedListing,
//     });

//   } catch (error) {
//     console.log("updateListingById error:", error);

//     return res.status(500).json({
//       message: "Error updating listing",
//       error: error.message,
//     });
//   }
// }

// filter category
export async function filterByCategory(req, res) {
  try {
    const { category } = req.query;
    let filter = {};
    if (category) {
      filter.category = {
        $regex: `^${category}$`,
        $options: "i",
      };
    }
    const listings = await listing.find(filter);
    res.status(200).json({
      success: true,
      listings,
    });
  } catch (error) {
    console.log("filterByCategory error:", error);
    return res.status(500).json({
      message: "Error filterByCategory listing",
      error: error.message,
    });
  }
}

export async function findCategory(req, res) {
  try {
    const categories = await listing.distinct("category");
    res.status(200).json({
      success: true,
      categories,
    });
  } catch (error) {
    console.log("findCategory error:", error);
    return res.status(500).json({
      message: "Error findCategory listing",
      error: error.message,
    });
  }
}

// export async function findLocation(req, res) {
//   try {
//     const location = await listing.distinct("location");
//     // console.log("location")
//      res.status(200).json({
//       success: true,
//       location,
//     });
//   } catch (error) {
//      console.log("findCategory error:", error);
//     return res.status(500).json({
//       message: "Error findCategory listing",
//       error: error.message,
//     });
//   }

// }

// find by location
export async function findLocation(req, res) {
  try {
    const { location } = req.query;
    const filter = {};
    if (location && location !== "All") {
      filter.location = {
        $regex: location.trim(),
        $options: "i",
      };
    }
    // console.log("location-->", location);
    const destinations  = await listing.distinct("location",filter);
    // console.log("listing", listing);
    res.status(200).json({
      success: true,
      destinations,
    });
  } catch (error) {
    console.error("getFilteredListings error:", error);
    res.status(500).json({
      message: "Error fetching filtered listings",
      error: error.message,
    });
  }
}



