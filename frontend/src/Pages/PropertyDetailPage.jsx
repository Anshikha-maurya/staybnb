
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Heart,
  Share,
  MapPin,

  ArrowLeft,
  ShieldCheck
} from "lucide-react";

import Api from "../api/ConnectApi.jsx";
import "./PropertyDetailPage.css";

function PropertyDetails() {
  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guest, setGuest] = useState(1);
  const [booking, setBooking] = useState(false);

  const today = new Date().toLocaleDateString("en-CA");

  const calculateNight = () => {
    if (!checkIn || !checkOut) return 0;

    const start = new Date(checkIn + "T00:00:00");
    const end = new Date(checkOut + "T00:00:00");

    return Math.round((end - start) / (1000 * 60 * 60 * 24));
  };

  const night = calculateNight();
  const price = Number(property?.price || 0);
  const totalPrice = night > 0 ? night * price : 0;

  const handleBooking = async () => {
    try {
      if (!checkIn || !checkOut) {
        alert("Please select check-in and check-out dates");
        return;
      }

      if (checkOut <= checkIn || night <= 0) {
        alert("Check-out must be after check-in");
        return;
      }

      setBooking(true);

      const bookingData = {
        listingId: id,
        checkIn,
        checkOut,
        night,
        guests: guest,
        totalPrice,
        totalNights: night
      };

      const res = await Api.post("/createBooking", bookingData);

      console.log("Booking saved:", res.data);
      alert("Booking created successfully!");

    } catch (error) {
      console.log("Booking error:", error);
      alert(error.response?.data?.message || "Booking failed");
    } finally {
      setBooking(false);
    }
  };

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await Api.get(`/getlisting/${id}`);
        const data = res.data;

        const listingData =
          data.Listing || data.listing || data.listings || data;

        setProperty(listingData);
      } catch (err) {
        console.log("Property Details Error:", err);
        setError("Unable to fetch property details");
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  if (loading) {
    return <p className="details-message">Loading property...</p>;
  }

  if (error) {
    return <p className="details-message">{error}</p>;
  }

  if (!property) {
    return <p className="details-message">Property not found.</p>;
  }

  const images = (property.images || [])
    .map((image) =>
      typeof image === "string"
        ? image
        : image.url || image.secure_url
    )
    .filter(Boolean);

  return (
    <main className="details-page">

      <Link to="/" className="back-link">
        <ArrowLeft size={18} />
        Back to properties
      </Link>

      {/* Header */}
      <div className="details-header">
        <h1>{property.title}</h1>

        <div className="details-header-actions">
          <button type="button" className="details-action">
            <Share size={17} />
            Share
          </button>

          <button type="button" className="details-action">
            <Heart size={17} />
            Save
          </button>
        </div>
      </div>

      {/* Location */}
      <div className="details-subtitle">
        <MapPin size={16} />
        <span>{property.location}</span>
      </div>

      {/* Gallery */}
      <section className="details-gallery">
        {images.length > 0 ? (
          images.slice(0, 5).map((image, index) => (
            <div
              className={`gallery-image gallery-image-${index + 1}`}
              key={index}
            >
              <img
                src={image}
                alt={`${property.title} ${index + 1}`}
              />
            </div>
          ))
        ) : (
          <div className="no-property-image">
            No images available
          </div>
        )}
      </section>

      {/* Main Layout */}
      <section className="details-layout">

        <div className="details-main-content">

          {/* Host Information */}
          <div className="host-information">
            <div>
              <h2>
                Entire place hosted by{" "}
                {property.owner?.username || "Host"}
              </h2>

              <p>Enjoy a comfortable stay at this property</p>
            </div>

            <div className="host-avatar">
              {property.owner?.username?.charAt(0).toUpperCase() || "H"}
            </div>
          </div>

          <hr />

          {/* Description */}
          <div className="details-description">
            <h2>About this place</h2>
            <p>{property.description}</p>
          </div>

          <hr />

          {/* Location */}
          <div className="details-location">
            <h2>Where you'll be</h2>

            <p>
              <MapPin size={18} />
              {property.location}
            </p>
          </div>

          <hr />

          {/* Host */}
          <div className="details-host">
            <h2>Meet your host</h2>

            <div className="host-card">
              <div className="host-avatar">
                {property.owner?.username?.charAt(0).toUpperCase() || "H"}
              </div>

              <div>
                <h3>{property.owner?.username || "Host"}</h3>
                <p>{property.owner?.email || "Host information"}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Card */}
        <aside className="details-booking-card">

          <div className="booking-price">
            <h2>₹{price.toLocaleString("en-IN")}</h2>
            <span>night</span>
          </div>

          <div className="booking-input-group">

            <div className="booking-date-fields">

              <div className="booking-field">
                <label htmlFor="checkIn">CHECK-IN</label>
                <input
                  id="checkIn"
                  type="date"
                  min={today}
                  value={checkIn}
                  onChange={(e) => {
                    setCheckIn(e.target.value);

                    if (checkOut && e.target.value >= checkOut) {
                      setCheckOut("");
                    }
                  }}
                />
              </div>

              <div className="booking-field">
                <label htmlFor="checkOut">CHECK-OUT</label>
                <input
                  id="checkOut"
                  type="date"
                  min={checkIn || today}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                />
              </div>

            </div>

            <div className="booking-field guests-field">
              <label htmlFor="guests">GUESTS</label>

              <select
                id="guests"
                value={guest}
                onChange={(e) => setGuest(Number(e.target.value))}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <button
            className="reserve-button"
            onClick={handleBooking}
            disabled={booking}
          >
            {booking ? "Booking..." : "Reserve"}
          </button>

          <p className="booking-note">
            You won't be charged yet
          </p>

          <div className="booking-info">
            <ShieldCheck size={19} />
            <span>Property booking details</span>
          </div>

          <div className="booking-location">
            <strong>Location</strong>
            <p>{property.location}</p>
          </div>

          {/* Price Calculation */}
          <div className="booking-total">

            <div className="price-row">
              <span>
                ₹{price.toLocaleString("en-IN")} × {night} nights
              </span>

              <span>
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="price-row total-row">
              <strong>Total before taxes</strong>
              <strong>
                ₹{totalPrice.toLocaleString("en-IN")}
              </strong>
            </div>

          </div>

          <div className="booking-security">
            <ShieldCheck size={17} />
            Secure booking
          </div>

        </aside>
      </section>
    </main>
  );
}

export default PropertyDetails;
