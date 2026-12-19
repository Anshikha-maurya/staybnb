
import { useState } from "react";
import {
  Star,
  Clock,
  Video,
  MapPin,
  X,
  Search,
  UserRound,
  CalendarDays,
  ArrowRight,
} from "lucide-react";
import "./OnlineExperiences.css";

function OnlineExperiences() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [bookingDone, setBookingDone] = useState(false);
  const [bookingDate, setBookingDate] = useState("");

  const experiences = [
    {
      id: 1,
      title: "Traditional Indian Cooking Class",
      category: "Cooking",
      description:
        "Learn to prepare delicious Indian and Gujarati dishes with a home chef. Discover traditional recipes, cooking techniques and kitchen secrets.",
      image:
        "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800",
      price: 499,
      duration: "1.5 hours",
      rating: 4.95,
      reviews: 128,
      host: {
        name: "Priya Sharma",
        image:
          "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300",
        profession: "Professional Home Chef",
        location: "Ahmedabad, India",
        experience: "5 years",
        about:
          "Priya loves sharing traditional Indian recipes and teaching people how to cook delicious homemade food.",
      },
    },
    {
      id: 2,
      title: "Yoga & Meditation at Home",
      category: "Wellness",
      description:
        "Relax your mind with guided yoga, breathing exercises and meditation. Perfect for beginners.",
      image:
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800",
      price: 299,
      duration: "1 hour",
      rating: 4.90,
      reviews: 96,
      host: {
        name: "Anjali Patel",
        image:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300",
        profession: "Certified Yoga Instructor",
        location: "Surat, India",
        experience: "6 years",
        about:
          "Anjali helps beginners improve their fitness and mindfulness through simple yoga practices.",
      },
    },
    {
      id: 3,
      title: "Mandala Painting Workshop",
      category: "Art",
      description:
        "Discover your creativity through beautiful mandala painting and learn new artistic techniques.",
      image:
        "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800",
      price: 399,
      duration: "2 hours",
      rating: 4.85,
      reviews: 84,
      host: {
        name: "Rahul Verma",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
        profession: "Artist & Art Teacher",
        location: "Jaipur, India",
        experience: "4 years",
        about:
          "Rahul enjoys teaching creative painting techniques and helping beginners explore art.",
      },
    },
    {
      id: 4,
      title: "Bollywood Dance & Garba",
      category: "Dance",
      description:
        "Learn energetic Bollywood moves and traditional Garba steps from an experienced dance instructor.",
      image:
        "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=800",
      price: 349,
      duration: "1 hour",
      rating: 4.88,
      reviews: 112,
      host: {
        name: "Neha Desai",
        image:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300",
        profession: "Dance Instructor",
        location: "Vadodara, India",
        experience: "7 years",
        about:
          "Neha teaches Bollywood and Garba dance to people of all skill levels.",
      },
    },
    {
      id: 5,
      title: "Mobile Photography Masterclass",
      category: "Photography",
      description:
        "Learn photography, lighting, composition and photo editing using your smartphone.",
      image:
        "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800",
      price: 399,
      duration: "1.5 hours",
      rating: 4.80,
      reviews: 75,
      host: {
        name: "Arjun Mehta",
        image:
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300",
        profession: "Professional Photographer",
        location: "Mumbai, India",
        experience: "8 years",
        about:
          "Arjun shares practical photography tips to help everyone capture better photos.",
      },
    },
    {
      id: 6,
      title: "DIY Handmade Gifts Workshop",
      category: "Crafts",
      description:
        "Create beautiful handmade gifts and learn DIY craft techniques from home.",
      image:
        "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800",
      price: 449,
      duration: "2 hours",
      rating: 4.92,
      reviews: 91,
      host: {
        name: "Meera Shah",
        image:
          "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=300",
        profession: "Handicraft Artist",
        location: "Surat, India",
        experience: "5 years",
        about:
          "Meera loves handmade art and teaches creative DIY projects for beginners.",
      },
    },
    {
      id: 7,
      title: "Speak English with Confidence",
      category: "Language",
      description:
        "Practice everyday English conversations and improve your speaking confidence.",
      image:
        "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800",
      price: 199,
      duration: "1 hour",
      rating: 4.87,
      reviews: 143,
      host: {
        name: "Riya Kapoor",
        image:
          "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300",
        profession: "English Communication Trainer",
        location: "Delhi, India",
        experience: "4 years",
        about:
          "Riya helps learners build confidence in everyday English conversations.",
      },
    },
    {
      id: 8,
      title: "Learn Guitar from Scratch",
      category: "Music",
      description:
        "Learn guitar chords, strumming patterns and your first easy song.",
      image:
        "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800",
      price: 399,
      duration: "1 hour",
      rating: 4.93,
      reviews: 105,
      host: {
        name: "Karan Malhotra",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
        profession: "Musician & Guitar Teacher",
        location: "Pune, India",
        experience: "6 years",
        about:
          "Karan teaches beginner-friendly guitar lessons and basic music techniques.",
      },
    },
  ];

  const categories = [
    "All",
    "Cooking",
    "Wellness",
    "Art",
    "Dance",
    "Photography",
    "Crafts",
    "Language",
    "Music",
  ];

  const filteredExperiences = experiences.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      item.host.name.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const closeDetails = () => {
    setSelectedExperience(null);
    setBookingDone(false);
    setBookingDate("");
  };

  return (
    <div className="online-page">
      <section className="online-hero">
        <span className="online-hero-tag">
          <Video size={15} /> CONNECT FROM ANYWHERE
        </span>
        <h1>Online Experiences</h1>
        <p>
          Discover unique activities and connect with amazing hosts
          from the comfort of your home.
        </p>

        <div className="online-search">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search cooking, yoga, art..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      <main className="online-container">
        <div className="online-heading">
          <div>
            <h2>Explore online experiences</h2>
            <p>Find something you love and learn something new.</p>
          </div>
          <span className="online-count">
            {filteredExperiences.length} experiences
          </span>
        </div>

        <div className="online-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "online-category active"
                  : "online-category"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="online-grid">
          {filteredExperiences.map((item) => (
            <article
              className="online-card"
              key={item.id}
              onClick={() => setSelectedExperience(item)}
            >
              <div className="online-image">
                <img src={item.image} alt={item.title} />
                <span className="online-live">
                  <Video size={14} /> Online
                </span>
              </div>

              <div className="online-info">
                <div className="online-title-row">
                  <h3>{item.title}</h3>
                  <span className="online-rating">
                    <Star size={15} fill="#222" />
                    {item.rating}
                  </span>
                </div>

                <p className="online-host-name">
                  Hosted by {item.host.name}
                </p>

                <p className="online-duration">
                  <Clock size={15} /> {item.duration}
                </p>

                <p className="online-price">
                  <strong>₹{item.price}</strong> / person
                </p>

                <button
                  className="online-view-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedExperience(item);
                  }}
                >
                  View Experience <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredExperiences.length === 0 && (
          <div className="online-empty">
            <h3>No experiences found</h3>
            <p>Try another search or category.</p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>

      {selectedExperience && (
        <div className="online-modal-overlay" onClick={closeDetails}>
          <div
            className="online-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="online-modal-close"
              onClick={closeDetails}
              aria-label="Close details"
            >
              <X size={22} />
            </button>

            {bookingDone ? (
              <div className="online-success">
                <div className="online-success-icon">✓</div>
                <h2>Booking Confirmed!</h2>
                <p>
                  Your demo booking for{" "}
                  <strong>{selectedExperience.title}</strong> is confirmed.
                </p>
                <p className="online-success-date">
                  <CalendarDays size={17} /> {bookingDate}
                </p>
                <button onClick={closeDetails}>
                  Continue Exploring
                </button>
                <small>
                  This is a portfolio demo. No real booking or payment was made.
                </small>
              </div>
            ) : (
              <>
                <img
                  className="online-modal-image"
                  src={selectedExperience.image}
                  alt={selectedExperience.title}
                />

                <div className="online-modal-content">
                  <span className="online-modal-category">
                    {selectedExperience.category} · Online
                  </span>
                  <h2>{selectedExperience.title}</h2>

                  <div className="online-modal-meta">
                    <span>
                      <Star size={16} fill="#222" />{" "}
                      {selectedExperience.rating} (
                      {selectedExperience.reviews} reviews)
                    </span>
                    <span>
                      <Clock size={16} /> {selectedExperience.duration}
                    </span>
                  </div>

                  <p className="online-description">
                    {selectedExperience.description}
                  </p>

                  <div className="online-host-profile">
                    <img
                      src={selectedExperience.host.image}
                      alt={selectedExperience.host.name}
                    />
                    <div>
                      <span>Hosted by</span>
                      <h3>{selectedExperience.host.name}</h3>
                      <p>{selectedExperience.host.profession}</p>
                    </div>
                  </div>

                  <div className="online-host-details">
                    <p>
                      <MapPin size={16} />
                      {selectedExperience.host.location}
                    </p>
                    <p>
                      <UserRound size={16} />
                      {selectedExperience.host.experience} of experience
                    </p>
                  </div>

                  <p className="online-host-about">
                    {selectedExperience.host.about}
                  </p>

                  <div className="online-booking">
                    <div>
                      <strong>₹{selectedExperience.price}</strong>
                      <span> / person</span>
                    </div>

                    <label htmlFor="booking-date">
                      Choose your demo session date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={new Date().toISOString().split("T")[0]}
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                    />

                    <button
                      disabled={!bookingDate}
                      onClick={() => setBookingDone(true)}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default OnlineExperiences;
