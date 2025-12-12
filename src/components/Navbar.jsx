import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-200 p-4 flex gap-4">
      <Link to="/">Home</Link>
      <Link to="/owner">Owner</Link>
    </nav>
  );
}