import { Heart } from "lucide-react";
import "./Property.css";
import Api from "../api/ConnectApi.jsx";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function PropertyGrid() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
 

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const res = await Api.get("/getAll");

        console.log("API Response:", res.data.Listing);

        // Handle different backend response formats
        const data = res.data;

        const listingData = Array.isArray(data) ? data : (data.listings ?? data.Listing ?? []);

        setListings(listingData);
       
      } catch (err) {
        console.log("Fetch Listing Error:", err);
        setError("Unable to fetch listings");
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, []);

  if (loading) {
    return <p>Loading properties...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (listings.length === 0) {
    return <p><b>No properties available.</b></p>;
  }

  return (
    <main className="property-section">
      <div className="property-grid">
        {listings.map((item) => (
          // console.log("57",item.images)
          <article className="property-card" key={item._id}>
             <Link
              to={`/property/${item._id}`}
              className="property-image-link"
            >
            <div className="property-image">
              <img
                src={item.images?.[0]}
                alt={item.title || "Property"}
                //      onLoad={() => console.log("Image loaded successfully")}
                // onError={() => console.log("Image failed to load")}
              />
            
            </div>
             </Link>
             
              <span className="favorite">
                <Heart />
              </span>
               <Link
              to={`/property/${item._id}`}
              className="property-details-link"
            >
            <div className="property-details">
              <div className="property-heading">
                <h3>{item.title}</h3>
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
