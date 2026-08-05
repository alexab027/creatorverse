import { supabase } from "../client.js";
import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function EditCreator(props) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageURL, setImageURL] = useState("");
  const [url, setURL] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    async function fetchCreator() {
      const { data, error } = await supabase
        .from("creators")
        .select()
        .eq("id", id)
        .single();
      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }
      if (data) {
        setName(data.name ?? "");
        setDescription(data.description ?? "");
        setImageURL(data.imageURL ?? "");
        setURL(data.url ?? "");
      }
      setLoading(false);
    }
    fetchCreator();
  }, [id]);
  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const { data, error } = await supabase
      .from("creators")
      .update({ name, description, imageURL, url })
      .eq("id", id)
      .select()
      .single();
    if (error) {
      setError(error.message);
      setSaving(false);
      return;
    }
    props.setCreators((currentCreators) =>
      currentCreators.map((creator) =>
        String(creator.id) === id ? data : creator,
      ),
    );
    navigate("/");
  }
  async function handleDelete() {
    if (!window.confirm(`Delete ${name}?`)) return;

    setSaving(true);
    setError("");
    const { error } = await supabase.from("creators").delete().eq("id", id);

    if (error) {
      setError(error.message);
      setSaving(false);
      return;
    }

    props.setCreators((currentCreators) =>
      currentCreators.filter((creator) => String(creator.id) !== id),
    );

    navigate("/");
  }

  if (loading) return <p className="status">Loading creator...</p>;

  return (
    <main className="form-page">
      <Link to={`/creators/${id}`}>Back to creator details</Link>
      <h1>Edit creator</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
        <label>
          URL
          <input
            type="url"
            value={url}
            onChange={(e) => setURL(e.target.value)}
            required
          />
        </label>
        <label>
          Description
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="5"
            required
          />
        </label>
        <label>
          Image URL (optional)
          <input
            type="url"
            value={imageURL}
            onChange={(e) => setImageURL(e.target.value)}
          />
        </label>
        {error && <p className="error">Unable to save changes: {error}</p>}
        <div className="actions">
          <button type="submit" disabled={saving}>{saving ? "Saving..." : "Update creator"}</button>
          <button className="danger" type="button" onClick={handleDelete} disabled={saving}>Delete creator</button>
        </div>
      </form>
    </main>
  );
}
export default EditCreator;
