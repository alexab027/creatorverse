import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../client.js";
import "../App.css";

export default function AddCreator() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageURL, setImageURL] = useState("");
  const [url, setURL] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const { data, error } = await supabase
      .from("creators")
      .insert([
        {
          name,
          description,
          imageURL,
          url,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Error adding creator:", error);
      return;
    }

    navigate(`/creators/${data.id}`);
  }

  return (
    <main className="form-page">
      <Link to="/">← Back to Creatorverse</Link>

      <h1>Add Creator</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>

        <label>
          Description
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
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
            required
          />
        </label>

        <button type="submit">Add Creator</button>
      </form>
    </main>
  );
}
