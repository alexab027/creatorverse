import { Link } from "react-router-dom";

function CreatorCard({ id, imageURL, name, description, url }) {
  return (
    <article className="creator-card">
      {imageURL && <img src={imageURL} alt={`${name}'s content`} />}
      <div className="creator-card__content">
        <h2>
          <Link to={`/creators/${id}`}>{name}</Link>
        </h2>
        <p>{description}</p>
        <div className="actions">
          <a href={url} target="_blank" rel="noopener noreferrer">
            Visit channel
          </a>
          <Link to={`/creators/${id}`}>View details</Link>
          <Link to={`/creators/${id}/edit`}>Edit</Link>
        </div>
      </div>
    </article>
  );
}

export default CreatorCard;
