import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-center">
      <h1 className="text-3xl my-6">
        Generation Thailand React - Assessment
      </h1>

      <div className="flex gap-6 justify-center">
        <Link to="/user" className="bg-white px-4 py-2 shadow">
          User Home View
        </Link>

        <Link to="/admin" className="bg-white px-4 py-2 shadow">
          Admin Home View
        </Link>
      </div>
    </div>
  );
}