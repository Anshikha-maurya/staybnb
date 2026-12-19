import Rating from "../model/ratingModel.js";
import mongoose from "mongoose";
export async function createRating(req,res) {
  try {
    const { listingId, rating } = req.body;
    const userId = req.user.userId||req.user.id;
    // console.log("req.user=>", req.user);
    // console.log("req.user.id",req.user?.userId);

    // Validate listing ID
    if (!mongoose.Types.ObjectId.isValid(listingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid listing ID",
      });
    }

    // Validate rating
    if (!Number.isInteger(Number(rating)) || Number(rating) < 1 || Number(rating) > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5",
      });
    }

    // Check existing rating
    const existingRating = await Rating.findOne({
      listing: listingId,
      user: userId,
    });

    if (existingRating) {
      existingRating.rating = Number(rating);
      await existingRating.save();

      return res.status(200).json({
        success: true,
        message: "Rating updated successfully",
        data: existingRating,
      });
    }

    // Create new rating
    const newRating = await Rating.create({
      listing: listingId,
      user: userId,
      rating: Number(rating),
    });

    return res.status(201).json({
      success: true,
      message: "Rating submitted successfully",
      data: newRating,
    });
  } catch (error) {
    console.error("Add Rating Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

export async function getRating(req, res) {
  try {
    const { listingId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(listingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid listing ID",
      });
    }

    const result = await Rating.aggregate([
      {
        $match: {
          listing: new mongoose.Types.ObjectId(listingId),
        },
      },
      {
        $group: {
          _id: "$listing",
          averageRating: { $avg: "$rating" },
          totalRatings: { $sum: 1 },
        },
      },
    ]);

    const averageRating = result.length ? Number(result[0].averageRating.toFixed(1)) : 0;
    const totalRatings = result.length ? result[0].totalRatings : 0;
    return res.status(200).json({
      success: true,
      averageRating,
      totalRatings,
    });
  } catch (error) {
    console.error("Get Rating Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

// export async function getUserRatingById(req, res) {
//   try {
//     const { listingId } = req.params;
//     // const userId =req.user.userId||req.user.id;
//     console.log("listingId=>", listingId);
//     console.log("req.user=>", req.user);

//     const rating = await Rating.findOne({
//       listing: listingId,
//       user: userId,
//     });

//     return res.status(200).json({
//       success: true,
//       rating: rating ? rating.rating : 0,
//     });
//   } catch (error) {
//     console.error("Get User Rating Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Internal server error",
//     });
//   }
// }

export async function getUserRatingById(req, res) {
  try {
    const { listingId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(listingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid listing ID",
      });
    }

    const userId = req.user.userId || req.user.id;

    const rating = await Rating.findOne({
      listing: listingId,
      user: userId,
    });

    return res.status(200).json({
      success: true,
      rating: rating ? rating.rating : 0,
    });

  } catch (error) {
    console.error("Get User Rating Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
