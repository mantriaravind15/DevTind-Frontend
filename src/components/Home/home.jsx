
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import "./home.css";
import Feed from "../Feed/feed";
import Navbar from "../Navbar/navbar";

const Home = () => {
  const navigate = useNavigate();

  const onLogout = () => {
    Cookies.remove("jwt_token");
    navigate("/login", { replace: true });
  };

  

  return (
    <div className="home-container">
        <Navbar/>
      <Feed/>
    </div>
  );
};

export default Home;
