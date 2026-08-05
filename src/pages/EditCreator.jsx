import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { supabase } from "../client.js";
import "../App.css";

export default function EditCreator() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageURL, setImageURL] = useState("");
  const [url, setURL] = useState("");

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

      setName(data.name);
      setDescription(data.description);
      setImageURL(data.imageURL || "");
      setURL(data.url);
    }

    fetchCreator();
  }, [id]);

  async function handleSubmit(event) {
    event.preventDefault();

    const { error } = await supabase
      .from("creators")
      .update({
        name,
        description,
        imageURL,
        url,
      })
      .eq("id", id);

    if (error) {
      console.error("Error updating creator:", error);
      return;
    }

    navigate(`/creators/${id}`);
  }
  async function handleDelete() {
    const { error } = await supabase.from("creators").delete().eq("id", id);

    if (error) {
      console.error("Error deleting creator:", error);
      return;
    }

    navigate("/");
  }
  return (
    <main className="form-page">
      <Link to={`/creators/${id}`}>← Back to creator</Link>

      <h1>Edit Creator</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>

        <label>
          Description
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>

        <label>
          Image URL
          <input
            type="url"
            value={imageURL}
            onChange={(event) => setImageURL(event.target.value)}
          />
        </label>

        <label>
          Channel URL
          <input
            type="url"
            value={url}
            onChange={(event) => setURL(event.target.value)}
          />
        </label>

        <div className="form-actions">
          <button type="submit">Save Changes</button>

          <button type="button" className="danger" onClick={handleDelete}>
            Delete Creator
          </button>
        </div>
      </form>
    </main>
  );
}
