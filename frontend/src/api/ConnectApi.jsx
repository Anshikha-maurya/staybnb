import axios from "axios";
const API = axios.create({
    // baseURL:"http://localhost:3000/app",
    baseURL:"https://staybnb-backend-140n.onrender.com/app",
    withCredentials:true

});
export default API;