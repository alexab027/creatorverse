import { useState } from "react";
import { supabase } from "../client.js";
import { Link, useNavigate } from "react-router-dom";

function AddCreator(props) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageURL, setImageURL] = useState("");
  const [url, setURL] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const { data, error } = await supabase
      .from("creators")
      .insert([{ name, description, imageURL, url }])
      .select()
      .single();
    if (error) {
      setError(error.message);
      setSaving(false);
      return;
    }
    props.setCreators((currentCreators) => [...currentCreators, data]);

    navigate("/");
  }
  return (
    <main className="form-page">
      <Link to="/">Back to all creators</Link>
      <h1>Add a creator</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>
          URL
          <input type="url" value={url} onChange={(e) => setURL(e.target.value)} placeholder="https://..." required />
        </label>
        <label>
          Description
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="5" required />
        </label>
        <label>
          Image URL (optional)
          <input type="url" value={imageURL} onChange={(e) => setImageURL(e.target.value)} placeholder="https://..." />
        </label>
        {error && <p className="error">Unable to add creator: {error}</p>}
        <button type="submit" disabled={saving}>{saving ? "Adding..." : "Add creator"}</button>
      </form>
    </main>
  );
}
export default AddCreator;
