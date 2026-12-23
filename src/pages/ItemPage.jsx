import { Link, useParams } from "react-router-dom";
import { places } from "../data.js";

export default function ItemPage() {
  const { id } = useParams();
  const item = places.find((p) => p.id === id);

  return (
    <main className="item-page">
      <h1>{item ? item.name : "Item not found"}</h1>
      {item && <p><strong>{item.area}</strong></p>}
      {item && <p>{item.text}</p>}
      <Link to="/map">Back to the map</Link>
    </main>
  );
}
