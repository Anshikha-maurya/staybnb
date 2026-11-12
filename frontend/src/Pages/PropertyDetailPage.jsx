
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Heart,
  Share,
  MapPin,
  Star,
  ArrowLeft
} from "lucide-react";

import Api from "../api/ConnectApi.jsx";
import "./PropertyDetailPage.css";

function PropertyDetails() {

  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchProperty = async () => {
      try {
        const res = await Api.get(`/getlisting/${id}`);

        const data = res.data;

        const listingData =
          data.Listing ||
          data.listing ||
          data.listings ||
          data;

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

  const images = (property.images || []).map((image) =>
    typeof image === "string" ? image : image.url || image.secure_url
  ).filter(Boolean);

  return (
    <main className="details-page">

      {/* Back Button */}
      <Link to="/" className="back-link">
        <ArrowLeft size={19} />
        Back to properties
      </Link>

      {/* Property Heading */}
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

      <div className="details-subtitle">
        <span>
          <MapPin size={16} />
          {property.location}
        </span>
      </div>

      {/* Image Gallery */}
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

      {/* Property Information */}
      <section className="details-layout">

        <div className="details-main-content">

          <div className="host-information">

            <div>
              <h2>Entire place hosted by {property.owner?.username || "Host"}</h2>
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

          {/* Host Details */}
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

        {/* Price Card */}
        <aside className="details-booking-card">

          <h2>
            ₹{property.price?.toLocaleString("en-IN")}
            <span> night</span>
          </h2>

          <div className="booking-info">
            <Star size={17} fill="#222" />
            <span>Property details</span>
          </div>

          <div className="booking-location">
            <strong>Location</strong>
            <p>{property.location}</p>
          </div>

          <div className="booking-total">
            <span>Price per night</span>
            <strong>₹{property.price?.toLocaleString("en-IN")}</strong>
          </div>

        </aside>

      </section>

    </main>
  );
}

export default PropertyDetails;
