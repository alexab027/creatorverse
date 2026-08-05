import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { supabase } from "../client.js";

function ViewCreator() {
  const { id } = useParams();
  const [creator, setCreator] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getCreator() {
      const { data, error: fetchError } = await supabase
        .from("creators")
        .select("*")
        .eq("id", id)
        .single();

      if (fetchError) {
        setError(fetchError.message);
      } else {
        setCreator(data);
      }
      setLoading(false);
    }

    getCreator();
  }, [id]);

  if (loading) return <p className="status">Loading creator...</p>;
  if (error)
    return <p className="status error">Unable to load creator: {error}</p>;

  return (
    <main className="detail-page">
      <Link to="/">Back to all creators</Link>
      {creator.imageURL && (
        <img src={creator.imageURL} alt={`${creator.name}'s content`} />
      )}
      <h1>{creator.name}</h1>
      <p>{creator.description}</p>
      <div className="actions">
        <a href={creator.url} target="_blank" rel="noopener noreferrer">
          Visit channel
        </a>
        <Link className="button" to={`/creators/${creator.id}/edit`}>
          Edit creator
        </Link>
      </div>
    </main>
  );
}

export default ViewCreator;
