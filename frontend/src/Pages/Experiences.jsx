
import { useState } from "react";
import { Star, Clock, MapPin } from "lucide-react";
import "./Experiences.css";

function Experiences() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Food & Drink",
    "Culture",
    "Art & Creativity",
    "Wellness",
    "Adventure",
    "Nature",
  ];

  const experiences = [
    {
      id: 1,
      title: "Traditional Cooking Class",
      location: "Surat, Gujarat",
      category: "Food & Drink",
      price: 999,
      duration: "2 hours",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800",
    },
    {
      id: 2,
      title: "Explore Heritage Streets",
      location: "Ahmedabad, Gujarat",
      category: "Culture",
      price: 599,
      duration: "3 hours",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800",
    },
    {
      id: 3,
      title: "Pottery Making Workshop",
      location: "Ahmedabad, Gujarat",
      category: "Art & Creativity",
      price: 799,
      duration: "2 hours",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800",
    },
    {
      id: 4,
      title: "Yoga & Meditation",
      location: "Dumas Beach, Surat",
      category: "Wellness",
      price: 499,
      duration: "1 hour",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800",
    },
    {
      id: 5,
      title: "Photography Walk",
      location: "Surat, Gujarat",
      category: "Adventure",
      price: 899,
      duration: "2 hours",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800",
    },
    {
      id: 6,
      title: "Beach Sunset Experience",
      location: "Dumas Beach, Surat",
      category: "Nature",
      price: 699,
      duration: "2 hours",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    },
  ];

  const filteredExperiences =
    activeCategory === "All"
      ? experiences
      : experiences.filter(
          (item) => item.category === activeCategory
        );

  return (
    <div className="experiences-page">

      <section className="experience-hero">
        <h1>Discover unforgettable experiences</h1>
        <p>
          Explore unique activities and create beautiful memories
          wherever you travel.
        </p>
      </section>

      <section className="experience-container">

        <div className="experience-header">
          <h2>Explore Experiences</h2>
          <p>Find something special to do during your stay.</p>
        </div>

        <div className="experience-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "category-btn active"
                  : "category-btn"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="experience-grid">
          {filteredExperiences.map((item) => (
            <article className="experience-card" key={item.id}>

              <div className="experience-image">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />
              </div>

              <div className="experience-info">

                <div className="experience-title">
                  <h3>{item.title}</h3>

                  <span className="experience-rating">
                    <Star
                      size={15}
                      fill="#F5A623"
                      color="#F5A623"
                    />
                    {item.rating}
                  </span>
                </div>

                <p className="experience-location">
                  <MapPin size={15} />
                  {item.location}
                </p>

                <p className="experience-category">
                  {item.category}
                </p>

                <p className="experience-duration">
                  <Clock size={15} />
                  {item.duration}
                </p>

                <div className="experience-price">
                  <strong>₹{item.price}</strong>
                  <span> / person</span>
                </div>

              </div>
            </article>
          ))}
        </div>

      </section>
    </div>
  );
}

export default Experiences;
