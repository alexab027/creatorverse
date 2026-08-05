import CreatorCard from "../components/CreatorCard";
import "../App.css";
import { useEffect, useState } from "react";
import { supabase } from "../client";
import { Link } from "react-router-dom";
export default function ShowCreators() {
  const [creators, setCreators] = useState([]);

  useEffect(() => {
    async function fetchCreators() {
      const { data, error } = await supabase.from("creators").select();
      if (error) {
        console.error(error);
        return;
      }
      setCreators(data);
    }
    fetchCreators();
  }, []);

  return (
    <div>
      <div className="hero-image">
        <img src="/creatorverse-banner.jpg" alt="Creatorverse banner" />
        <h1 className="hero-title">Creatorverse</h1>
      </div>
      <main className="home-content">
        <div className="intro-text">
          <h2>Welcome to Creatorverse!</h2>
          <p>
            Discover the universe of inspiring and helpful math and science
            youtubers
          </p>
        </div>
        <Link to="/add" className="button add-creator-button">
          Add a Creator
        </Link>

        <div className="creator-grid">
          {creators.map((creator) => (
            <CreatorCard
              key={creator.id}
              id={creator.id}
              name={creator.name}
              description={creator.description}
              imageURL={creator.imageURL}
              url={creator.url}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
