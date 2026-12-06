
import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import "./feed.css";

const Feed = () => {
  const [developers, setDevelopers] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const getUsers = async () => {
      const token = Cookies.get("jwt_token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const url = "https://jobbybackend-1.onrender.com/users/feed/";

        const options = {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const response = await fetch(url, options);

        if (response.status === 401 || response.status === 403) {
          Cookies.remove("jwt_token");
          navigate("/login", { replace: true });
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to fetch developers");
        }

        const data = await response.json();
        console.log(data)

        setDevelopers(data);
      } catch (error) {
        console.error("Feed error:", error);
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, [navigate]);

  const onIgnore = (id) => {
    setDevelopers((prev) =>
      prev.filter((developer) => developer._id !== id)
    );
  };

  
const onInterested = async (id) => {
    try {
        const token = Cookies.get("jwt_token")
        const status = "intrested"

        const url = `https://jobbybackend-1.onrender.com/user/request/send/${status}/${id}`

        const options = {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

        const response = await fetch(url, options)
        const data = await response.text()

        if (!response.ok) {
            throw new Error(data)
        }

        console.log(data)

        setDevelopers((prev) =>
            prev.filter((developer) => developer._id !== id)
        )

    } catch (error) {
        console.log(error)
    }
}


  if (loading) {
    return <div className="loading">Loading developers...</div>;
  }

  return (
    <div className="feed-container">
      <section className="feed-hero">
        <h1>Find Your Developer Match</h1>

        <p>
          Connect with talented developers,
          share ideas and build amazing projects.
        </p>
      </section>

      <section className="feed-content">

        <div className="feed-heading">
          <h2>Discover Developers</h2>
          <p>Find people who share your passion for coding.</p>
        </div>

        {developers.length === 0 ? (
          <div className="empty-feed">
            <h2>No Developers Found</h2>
            <p>Come back later to discover more developers!</p>
          </div>
        ) : (

          <div className="developer-grid">

            {developers.map((developer) => (

              <div className="developer-card" key={developer._id}>

                <div className="card-top">
                  <img
                    src={
                      developer.photoUrl
                    }
                    alt={developer.firstName}
                    className="developer-image"
                  />
                </div>

                <h3>
                  {developer.firstName} {developer.lastName}
                </h3>

                <p className="developer-role">
                  {developer.about }
                </p>

                <div className="skills">
                  {developer.skills?.length > 0 ? (
                    developer.skills.map((skill, index) => (
                      <span key={index}>{skill}</span>
                    ))
                  ) : (
                    <span>No skills added</span>
                  )}
                </div>

                <div className="action-buttons">

                  <button
                    className="ignore-btn"
                    onClick={() => onIgnore(developer._id)}
                  >
                    ✕ Ignore
                  </button>

                  <button
                    className="interested-btn"
                    onClick={() => onInterested(developer._id)}
                  >
                    ♥ Interested
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
};

export default Feed;
