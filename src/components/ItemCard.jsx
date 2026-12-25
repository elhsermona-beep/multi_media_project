import { Link } from "react-router-dom";

export default function ItemCard({
  variant = "feature",
  id,
  icon,
  image,
  title,
  city,
  text,
}) {
  if (variant === "collection") {
    return (
      <article className="collection-card">
        {image && <img src={image} alt={title} className="collection-card-img" />}
        <div className="collection-card-body">
          <h2>{title}</h2>
          {city && <span className="collection-card-city">{city}</span>}
          <p>{text}</p>
          <Link to={`/item/${id}`} className="view-3d-btn">
            View In 3D
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="card">
      <div>
        <img src={icon} alt={title + " icon"} />
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}