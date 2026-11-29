// import "./Navbar.css";
// import { Link } from "react-router-dom";
// import { Search, Menu, UserRound, Globe } from "lucide-react";
// import { useState, useEffect } from "react";
// import Api from "../api/ConnectApi.jsx";
// import { useNavigate } from "react-router-dom";


// function Navbar() {
//   const [destination, setDestination] = useState("");
//   const [locations, setLocations] = useState([]);
//   const [showDestinations, setShowDestinations] = useState(false);
//   const [checkIn, setCheckIn] = useState("");
// const [checkOut, setCheckOut] = useState("");
//   const navigate = useNavigate();
//   const handleSearch = () => {
//   //   console.log("Check In:", checkIn);
//   // console.log("Check Out:", checkOut);
//   // if (!destination.trim()) {
//   //   alert("Please select a location");
//   //   return;
//   // }else 
//   if (!checkIn || !checkOut) {
//     alert("Please select check-in and check-out dates");
//     return;
//   }

//   if (checkOut <= checkIn) {
//     alert("Check-out date must be after check-in date");
//     return;
//   }


//   // navigate(`/?location=${encodeURIComponent(destination)}`);
//   navigate(
//   `/?location=${encodeURIComponent(destination)}&checkIn=${checkIn}&checkOut=${checkOut}`
// );
// };
//   useEffect(() => {
//     if (!destination.trim()) {
//       setLocations([]);
//       return;
//     }

//     const fetchLocations = async () => {
//       try {
//         const res = await Api.get("/destination", {
//           params: {
//             location: destination,
//           },
//         });

//         if (res.data.success) {
//           setLocations(res.data.destinations);
//         }
//       } catch (error) {
//         console.log("Location Error:", error);
//       }
//     };

//     fetchLocations();
//   }, [destination]);

//   return (
//     <header className="navbar">
//       {/* Logo */}
//       <Link to="/" className="navbar-logo">
//         <span className="logo-symbol">⌂</span>
//         <span>staybnb</span>
//       </Link>

//       {/* Navigation */}
//       <nav className="navbar-links">
//         <button className="navbar-link active">Stays</button>
//         <button className="navbar-link">Experiences</button>
//         <button className="navbar-link">Online Experiences</button>
//       </nav>


      

//       {/* Right Actions */}
//       <div className="navbar-actions">{/* Your profile and other buttons */}</div>

//       {/* All search elements must stay inside this div */}
//       <div className="navbar-search">
//         <div className="search-section destination-section">
//           <label>Where</label>
//           <input
//             type="text"
//             placeholder="Search destinations"
//             value={destination}
//             onFocus={() => setShowDestinations(true)}
//             onChange={(e) => {
//               setDestination(e.target.value);
//               setShowDestinations(true);
//             }}
//           />

//           {showDestinations && destination.trim() && (
//             <div className="destination-dropdown">
//               {locations.length > 0 ? (
//                 locations.map((place) => (
//                   <div
//                     key={place}
//                     className="destination-option"
//                     onMouseDown={() => {
//                       setDestination(place);
//                       setShowDestinations(false);
//                     }}
//                   >
//                     📍 {place}
//                   </div>
//                 ))
//               ) : (
//                 <p>No locations found</p>
//               )}
//             </div>
//           )}
//         </div>

//         <div className="search-divider" />

//         <div className="search-section date-section">
//           <label>Check in</label>
//           <input type="date"  values={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
//           <small>Add dates</small>
//         </div>

//         <div className="search-divider" />

//         <div className="search-section date-section">
//           <label>Check out</label>
//           <input type="date"  values={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
//           <small>Add dates</small>
//         </div>

//         <div className="search-divider" />

//         <div className="search-section guests-section">
//           <label>Who</label>
//           <select>
//             <option value="1">1 Guest</option>
//             <option value="2">2 Guests</option>
//             <option value="3">3 Guests</option>
//           </select>
//           <small>Add guests</small>
//         </div>

//         <button className="search-submit" onClick={handleSearch}>
//           <Search size={21} />
//         </button>
//       </div>
//     </header>
//   );
// }
// export default Navbar;













import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { Search, Menu, UserRound, Globe } from "lucide-react";
import { useState, useEffect } from "react";
import Api from "../api/ConnectApi.jsx";

const popupStyle = {
  display: "block",
  width: "100%",
  boxSizing: "border-box",
  padding: "14px 18px",
  background: "white",
  border: "none",
  textAlign: "left",
  textDecoration: "none",
  color: "#222",
  fontSize: "14px",
  cursor: "pointer",
};

function Navbar() {
  const [destination, setDestination] = useState("");
  const [locations, setLocations] = useState([]);
  const [showDestinations, setShowDestinations] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");

  const navigate = useNavigate();

  const handleSearch = () => {
    if (!checkIn || !checkOut) {
      alert("Please select check-in and check-out dates");
      return;
    }

    if (checkOut <= checkIn) {
      alert("Check-out date must be after check-in date");
      return;
    }

    navigate(
      `/?location=${encodeURIComponent(destination)}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`
    );
  };

  useEffect(() => {
    if (!destination.trim()) {
      setLocations([]);
      return;
    }

    const fetchLocations = async () => {
      try {
        const res = await Api.get("/destination", {
          params: {
            location: destination,
          },
        });

        if (res.data.success) {
          setLocations(res.data.destinations);
        }
      } catch (error) {
        console.log("Location Error:", error);
      }
    };

    fetchLocations();
  }, [destination]);

  return (
    <header className="navbar">

      {/* Logo */}
      <Link to="/" className="navbar-logo">
        <span className="logo-symbol">⌂</span>
        <span>staybnb</span>
      </Link>

      {/* Navigation */}
      <nav className="navbar-links">
        <button className="navbar-link active">Stays</button>
        <button className="navbar-link">Experiences</button>
        <button className="navbar-link">Online Experiences</button>
      </nav>

      {/* Right Actions */}
      <div className="navbar-actions">

        <button className="host-link">
          Become a host
        </button>

        <button className="globe-link" aria-label="Language">
          <Globe size={20} />
        </button>

        {/* Profile Dropdown */}
        <div className="profile-dropdown">
          <details>
            <summary className="profile-menu" aria-label="Profile menu">
              <Menu size={20} />
              <UserRound size={25} />
            </summary>

            <div className="profile-dropdown-content">

              <Link to="/signup" style={popupStyle}>
                Sign up
              </Link>

              <Link to="/login" style={popupStyle}>
                Log in
              </Link>

              <hr />

              <button style={popupStyle}>
                Log out
              </button>

            </div>
          </details>
        </div>
      </div>

      {/* Search Section */}
      <div className="navbar-search">

        {/* Destination */}
        <div className="search-section destination-section">
          <label>Where</label>

          <input
            type="text"
            placeholder="Search destinations"
            value={destination}
            onFocus={() => setShowDestinations(true)}
            onChange={(e) => {
              setDestination(e.target.value);
              setShowDestinations(true);
            }}
          />

          {showDestinations && destination.trim() && (
            <div className="destination-dropdown">
              {locations.length > 0 ? (
                locations.map((place) => (
                  <div
                    key={place}
                    className="destination-option"
                    onMouseDown={() => {
                      setDestination(place);
                      setShowDestinations(false);
                    }}
                  >
                    📍 {place}
                  </div>
                ))
              ) : (
                <p>No locations found</p>
              )}
            </div>
          )}
        </div>

        <div className="search-divider" />

        {/* Check In */}
        <div className="search-section date-section">
          <label>Check in</label>

          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
          />

          <small>Add dates</small>
        </div>

        <div className="search-divider" />

        {/* Check Out */}
        <div className="search-section date-section">
          <label>Check out</label>

          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
          />

          <small>Add dates</small>
        </div>

        <div className="search-divider" />

        {/* Guests */}
        <div className="search-section guests-section">
          <label>Who</label>

          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
            <option value="5">5 Guests</option>
          </select>

          <small>Add guests</small>
        </div>

        <button
          className="search-submit"
          onClick={handleSearch}
          aria-label="Search stays"
        >
          <Search size={21} />
        </button>

      </div>
    </header>
  );
}

export default Navbar;
