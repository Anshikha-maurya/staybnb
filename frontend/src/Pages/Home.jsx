
import "./Home.css";

function Home() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <p className="hero-label">YOUR NEXT ADVENTURE</p>

        <h1>
          Find a place
          <br />
          that feels like home.
        </h1>

        <p className="hero-description">
          Discover beautiful stays, unique homes, and
          unforgettable destinations.
        </p>

        <button
          className="explore-button"
          onClick={() =>
            document.querySelector(".navbar-search")?.scrollIntoView({
              behavior: "smooth",
              block: "center",
            })
          }
        >
          Explore stays
        </button>
      </section>
    </main>
  );
}

export default Home;
