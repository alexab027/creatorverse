import CreatorCard from "../components/CreatorCard.jsx";
import { Link } from "react-router-dom";

function ShowCreators({ creators, loading, error }) {
  return (
    <main>
      <header className="page-header">
        <div>
          <h1>Creatorverse</h1>
          <p>Discover creators worth following.</p>
        </div>
        <Link className="button" to="/new">
          Add creator
        </Link>
      </header>

      {loading && <p className="status">Loading creators...</p>}
      {error && <p className="status error">Unable to load creators: {error}</p>}
      {!loading && !error && creators.length === 0 && (
        <p className="status">No creators yet. Add the first one!</p>
      )}
      <section className="creator-grid" aria-label="Content creators">
        {creators.map((creator) => (
          <CreatorCard key={creator.id} {...creator} />
        ))}
      </section>
    </main>
  );
}

export default ShowCreators;
