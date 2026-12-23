import { Link } from "react-router-dom";

export default function Footer({ text }) {
  return (
    <footer>
      <p>{text}</p>
      <div>
        <Link to="/">Home</Link>
        <Link to="/#collection">Collection</Link>
        <Link to="/#about">About &amp; Credits</Link>
      </div>
    </footer>
  );
}
