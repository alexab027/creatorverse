import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "../client";
import "../App.css";
export default function ViewCreator() {
  const { id } = useParams();
  const [creator, setCreator] = useState(null);

  useEffect(() => {
    async function fetchCreator() {
      const { data, error } = await supabase
        .from("creators")
        .select()
        .eq("id", id)
        .single();
      if (error) {
        console.error("Error fetching creator:", error);
        return;
      }
      setCreator(data);
    }
    fetchCreator();
  }, [id]);
  if (!creator) {
    return <p>Loading creator...</p>;
  }
  return (
    <main className="detail-page">
      <Link to="/">← Back to Creatorverse</Link>

      <article className="creator-detail">
        {creator.imageURL && (
          <img src={creator.imageURL} alt={`${creator.name}'s content`} />
        )}

        <div className="creator-detail__content">
          <h1>{creator.name}</h1>
          <p>{creator.description}</p>
          <p className="actions">
            <a href={creator.url} target="_blank" rel="noopener noreferrer">
              Visit channel
            </a>{" "}
            <Link
              to={`/creators/${creator.id}/edit`}
              className="icon-button"
              aria-label={`Edit ${creator.name}`}
              title="Edit creator details"
            >
              ✎
            </Link>{" "}
          </p>
        </div>
      </article>
    </main>
  );
}
