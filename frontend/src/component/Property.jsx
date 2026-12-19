// import { Heart } from "lucide-react";
import "./Property.css";
import Api from "../api/ConnectApi.jsx";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import { Star } from "lucide-react";

function PropertyGrid() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams] = useSearchParams();

  const destination = searchParams.get("location") || "";
  const checkOut = searchParams.get("checkOut") || "";
  const checkIn = searchParams.get("checkIn") || "";
  const guests = searchParams.get("guests") || "";

  // const { category } = useParams();
  const category = searchParams.get("category");

  // setListings(response.data.listings);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        setLoading(true);
        setError("");
        let res;
        if (category) {
          // Fetch category-wise listings
          // res = await Api.get(`/findByCategory/${encodeURIComponent(category)}`);
          res = await Api.get("/findByCategory", {
            params: {
              category: category,
            },
          });
          // setListings(res.data.categories);
        } else {
          if (destination && !checkIn && !checkOut) {
            res = await Api.get("/searchListing", {
              params: { destination },
            });
          } else if (checkIn && checkOut) {
            res = await Api.get("/searchListing", {
              params: {
                destination,
                checkIn,
                checkOut,
                guests,
              },
            });
          } else {
            // let res;
            res = await Api.get("/getAll");

            // console.log("API Response:", res.data.Listing);

            // Handle different backend response formats
          }
        }
        // const data = res.data;
        // console.log("63 property->", res.data);

        // const listingData = Array.isArray(data) ? data : (data.listings ?? data.Listing ?? []);

        // setListings(listingData);
        const data = res.data.Listing || res.data.listings || res.data.listing || [];
        // console.log("Final Listing:", data);
        // console.log("Total Listing:", data.length);

        // setListings(Array.isArray(data) ? data : []);

        const listingsWithRatings = await Promise.all(
          data.map(async (item) => {
            try {
              const ratingRes = await Api.get(`/getAverageRating/${item._id}`);

              return {
                ...item,
                averageRating: ratingRes.data.averageRating,
                 totalRatings: ratingRes.data.totalRatings,
              };
            } catch (error) {
              console.error("Rating fetch error:", item._id, error.response?.status);

              return {
                ...item,
                averageRating: 0,
              };
            }
          }),
        );

        setListings(listingsWithRatings);
        // setListings(updatedListings);
      } catch (err) {
        console.log("Fetch Listing Error:", err);
        setError("Unable to fetch listings");
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, [destination, checkIn, checkOut, guests, category]);

  if (loading) {
    return <p>Loading properties...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (listings.length === 0) {
    return (
      <p>
        <b>No properties available.</b>
      </p>
    );
  }

  return (
    <main className="property-section">
      <div className="property-grid">
        {listings.map((item) => (
          // console.log("57",item.images)
          <article className="property-card" key={item._id}>
            <Link to={`/property/${item._id}`} className="property-image-link">
              <div className="property-image">
                <img
                  src={item.images?.[0]}
                  alt={item.title || "Property"}
                  //      onLoad={() => console.log("Image loaded successfully")}
                  // onError={() => console.log("Image failed to load")}
                />
              </div>
            </Link>

            <span className="favorite">{/* <Heart /> */}</span>
            <Link to={`/property/${item._id}`} className="property-details-link">
              <div className="property-details">
                <div className="property-heading">
                  <h3>{item.title}</h3>
                  <div className="property-rating">
                    {/* <span className="rating-star">★</span> */}
                    <Star size={16} fill="#F5A623" color="#F5A623" />
                    <span>{item.averageRating ? item.averageRating.toFixed(1) : "0.0"}</span>
                    <span className="total-ratings">({item.totalRatings || 0})</span>
                  </div>
                </div>

                <p>{item.location}</p>

                <p className="price">
                  <strong>₹{item.price}</strong> night
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}

export default PropertyGrid;
