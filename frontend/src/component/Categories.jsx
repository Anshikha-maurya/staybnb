import "./Categories.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Api from "../api/ConnectApi.jsx";
function Categories() {
  const navigate = useNavigate();
  const [category, setCategories] = useState([]);
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const token = localStorage.getItem("token");

        console.log("Token:", token);
        const res = await Api.get("/category");
        console.log(res.data);
        // setCategories(res.data.category);
        setCategories(Array.isArray(res.data) ? res.data : res.data.categories);
      } catch (error) {
        console.log("fetch Category error", error);
      }
    };
    fetchCategory();
  }, []);
  const handleSearch = async (cat) => {
    // navigate(`/findByCategory/${encodeURIComponent(cat)}`);
    navigate(`/?category=${encodeURIComponent(cat)}`);
    // const result = await  Api.get("/findByCategory", {
    //     params: {
    //             category:cat
    //           },
    // });
    // console.log(" result.data", result.data);
  };

  return (
    <section className="categories-section">
      <div className="category-list">
        {/* <div className="category active">
          <div className="category-image">Rooms</div>
          <span>Rooms</span>
        </div> */}
        {Array.isArray(category) &&
          category.map((cat) => (
            <div className="category" key={cat} onClick={() => handleSearch(cat)}>
              <div className="category-image">{cat}</div>
              <span>{cat}</span>
            </div>
          ))}
      </div>

      <button className="filters-button">Filters</button>
    </section>
  );
}

export default Categories;
