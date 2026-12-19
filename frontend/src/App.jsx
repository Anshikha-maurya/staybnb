
import Navbar from "./component/Navbar.jsx";
import Categories from "./component/Categories.jsx";
import Property from "./component/Property.jsx";
import Footer from "./component/Footer.jsx";
import Home from "./Pages/Home.jsx";
import Signup from "../src/Pages/Signup.jsx";
import Login from "../src/Pages/Login.jsx";
import Experiences from "./Pages/Experiences.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PropertyDetails from "./Pages/PropertyDetailPage.jsx";
import OnlineExperiences from "./Pages/OnlineExperiences.jsx";  

    
  function HomePage(){
    return(
      <>
        <Categories/>
        <Property/>
        <Home/>
        <Footer/>
      </>
    )
  }


function App() {
  return (
    <>
      <Router>
        <Navbar/>
        <Routes>
          <Route path="/" element={<HomePage />}></Route>
          <Route path="/Signup" element={<Signup/>}></Route>
          <Route path="/Login" element={<Login/>}></Route>
          <Route
  path="/findByCategory/:category"
  element={<HomePage />}
/>        
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/OnlineExperiences" element={<OnlineExperiences />} />

          <Route path="/property/:id" element={<PropertyDetails />} />
        </Routes>
      </Router>
    </>
  );
}
export default App;
