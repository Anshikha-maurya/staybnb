import Booking from "../model/BookingModel.js";
import Listing from "../model/listingModel.js";

// Create Booking
export async function createBooking(req, res) {
  try {
    const { listingId, checkIn, checkOut, guests } = req.body;

    // Check required fields
    if (!listingId || !checkIn || !checkOut || !guests) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Convert date strings to UTC dates
    const startDate = new Date(`${checkIn}T00:00:00.000Z`);
    const endDate = new Date(`${checkOut}T00:00:00.000Z`);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime()) || endDate <= startDate) {
      return res.status(400).json({
        message: "Invalid check-in or check-out date",
      });
    }

    // Calculate total nights
    const totalNights = Math.round((endDate - startDate) / (1000 * 60 * 60 * 24));

    // Find listing
    const listing = await Listing.findById(listingId);
    // console.log("Listing found:", listing);

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    // Check property availability
    const existingBooking = await Booking.findOne({
      listingId,
      status: { $in: ["pending", "confirmed"] },

      checkIn: { $lt: endDate },
      checkOut: { $gt: startDate },
    });

    if (existingBooking) {
      return res.status(409).json({
        message: "Property is already booked for these dates",
      });
    }

    // Calculate total price
    const totalPrice = totalNights * listing.price;

    // Create booking
    const booking = await Booking.create({
      userId: req.user.userId,
      listingId,
      checkIn: startDate,
      checkOut: endDate,
      guests,
      totalNights,
      totalPrice,
      status: "confirmed",
    });

    return res.status(201).json({
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    console.log("Create Booking Error:", error);

    return res.status(500).json({
      message: "Error creating booking",
      error: error.message,
    });
  }
}




// export async function searchListings(req, res) {
//   try {
//     const { checkIn, checkOut,destination  } = req.query;

//     // Validate required dates
//     if (!checkIn || !checkOut) {
//       return res.status(400).json({
//         success: false,
//         message: "Please select both dates"
//       });
//     }
//     // Validate date format
//     const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

//     if (!dateRegex.test(checkIn) || !dateRegex.test(checkOut)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid date format"
//       });
//     }

//     // Convert dates to UTC
//     const startDate = new Date(`${checkIn}T00:00:00.000Z`);
//     const endDate = new Date(`${checkOut}T00:00:00.000Z`);

//     if (
//       isNaN(startDate.getTime()) ||
//       isNaN(endDate.getTime()) ||
//       startDate.toISOString().slice(0, 10) !== checkIn ||
//       endDate.toISOString().slice(0, 10) !== checkOut ||
//       endDate <= startDate
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid booking dates"
//       });
//     }

//     // Find overlapping bookings
//     const bookings = await Booking.find({
//       status: {
//         $in: ["pending", "confirmed"]
//       },
//       checkIn: { $lt: endDate },
//       checkOut: { $gt: startDate }
//     }).select("listingId");

//     // Get booked property IDs
//     const bookedIds = bookings.map(
//       (booking) => booking.listingId
//     );

//     // Find available properties
//     const listings = await Listing.find({
//       _id: { $nin: bookedIds }
//     }).populate("owner");

//     return res.status(200).json({
//       success: true,
//       count: listings.length,
//       listings
//     });

//   } catch (error) {
//     console.log("Search Listings Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Unable to search properties",
//       error: error.message
//     });
//   }
// }






// export async function searchListings(req, res) {
//   try {
//     const { checkIn, checkOut, destination, guests } = req.query;

//     // Validate required dates
//     if (!checkIn || !checkOut) {
//       return res.status(400).json({
//         success: false,
//         message: "Please select both dates"
//       });
//     }

//     // Validate date format
//     const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

//     if (!dateRegex.test(checkIn) || !dateRegex.test(checkOut)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid date format"
//       });
//     }

//     // Convert dates to UTC
//     const startDate = new Date(`${checkIn}T00:00:00.000Z`);
//     const endDate = new Date(`${checkOut}T00:00:00.000Z`);

//     if (
//       isNaN(startDate.getTime()) ||
//       isNaN(endDate.getTime()) ||
//       startDate.toISOString().slice(0, 10) !== checkIn ||
//       endDate.toISOString().slice(0, 10) !== checkOut ||
//       endDate <= startDate
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid booking dates"
//       });
//     }

//     // Find overlapping bookings
//     const bookings = await Booking.find({
//       status: {
//         $in: ["pending", "confirmed"]
//       },
//       checkIn: { $lt: endDate },
//       checkOut: { $gt: startDate }
//     }).select("listingId");

//     // Get booked property IDs
//     const bookedIds = bookings.map(
//       (booking) => booking.listingId
//     );

//     // Build listing filter
//     const filter = {
//       _id: { $nin: bookedIds }
//     };

//     // Destination filter
//     if (destination && destination.trim()) {
//       const escapedDestination = destination.trim().replace(
//         /[.*+?^${}()|[\]\\]/g,
//         "\\$&"
//       );

//       filter.location = {
//         $regex: escapedDestination,
//         $options: "i"
//       };
//     }

//     // Find available properties
//     const listings = await Listing.find(filter)
//       .populate("owner");

//     return res.status(200).json({
//       success: true,
//       count: listings.length,
//       listings
//     });

//   } catch (error) {
//     console.log("Search Listings Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Unable to search properties",
//       error: error.message
//     });
//   }
// }










export async function searchListings(req, res) {
  try {
    const { checkIn, checkOut, destination } = req.query;

    // Step 1: Create location filter
    const filter = {};

    if (destination) {
      filter.location = destination;
    }

    let bookedIds = [];

    // Step 2: Check booking availability only when dates are provided
    if (checkIn && checkOut) {
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

      if (!dateRegex.test(checkIn) || !dateRegex.test(checkOut)) {
        return res.status(400).json({
          success: false,
          message: "Invalid date format"
        });
      }

      const startDate = new Date(`${checkIn}T00:00:00.000Z`);
      const endDate = new Date(`${checkOut}T00:00:00.000Z`);

      if (
        isNaN(startDate.getTime()) ||
        isNaN(endDate.getTime()) ||
        startDate.toISOString().slice(0, 10) !== checkIn ||
        endDate.toISOString().slice(0, 10) !== checkOut ||
        endDate <= startDate
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid booking dates"
        });
      }

      const bookings = await Booking.find({
        status: { $in: ["pending", "confirmed"] },
        checkIn: { $lt: endDate },
        checkOut: { $gt: startDate }
      }).select("listingId");

      bookedIds = bookings.map((booking) => booking.listingId);
    }

    // Step 3: Fetch matching listings
    const listings = await Listing.find({
      ...filter,
      _id: { $nin: bookedIds }
    }).populate("owner");

    return res.status(200).json({
      success: true,
      count: listings.length,
      listings
    });

  } catch (error) {
    console.log("Search Listings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to search properties",
      error: error.message
    });
  }
}