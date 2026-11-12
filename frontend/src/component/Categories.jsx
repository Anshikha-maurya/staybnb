
import "./Categories.css";

function Categories() {
  return (
    <section className="categories-section">
      <div className="category-list">

        <div className="category active">
          <div className="category-image">Rooms</div>
          <span>Rooms</span>
        </div>

        <div className="category">
          <div className="category-image">Pools</div>
          <span>Amazing pools</span>
        </div>

        <div className="category">
          <div className="category-image">Farms</div>
          <span>Farms</span>
        </div>

        <div className="category">
          <div className="category-image">Views</div>
          <span>Amazing views</span>
        </div>

        <div className="category">
          <div className="category-image">Windmills</div>
          <span>Windmills</span>
        </div>

        <div className="category">
          <div className="category-image">Nature</div>
          <span>Countryside</span>
        </div>

        <div className="category">
          <div className="category-image">Camping</div>
          <span>Camping</span>
        </div>

        <div className="category">
          <div className="category-image">Castles</div>
          <span>Castles</span>
        </div>

        <div className="category">
          <div className="category-image">Beach</div>
          <span>Beachfront</span>
        </div>

        <div className="category">
          <div className="category-image">Caves</div>
          <span>Caves</span>
        </div>

      </div>

      <button className="filters-button">
        Filters
      </button>
    </section>
  );
}

export default Categories;
