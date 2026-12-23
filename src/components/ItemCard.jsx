export default function ItemCard({ icon, title, text }) {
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
