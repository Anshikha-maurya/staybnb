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
    console.log("Listing found:", listing);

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
