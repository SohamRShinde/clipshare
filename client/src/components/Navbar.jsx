import axios from "axios";
import { Link,useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../AuthContext";

export default function Navbar() {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      await axios.post("/logout", {}, { withCredentials: true });
      setUser(null); // clear context
      navigate("/login"); // optional: redirect to login
    } catch (err) {
      console.error("Logout failed", err);
    }
  };
  return (
  <nav className="flex justify-between items-center bg-gray-900 text-white shadow-md px-6 py-3 sticky top-0 z-10">
    {/* Left - Brand or Profile */}
    <div className="flex items-center gap-4">
      <Link to="/" className="text-2xl font-bold text-teal-400 hover:text-teal-300 transition">
        ClipShare
      </Link>
      {user && (
        <Link
          to="/profile"
          className="hidden sm:inline-block bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition"
        >
          Profile
        </Link>
      )}
    </div>

    {/* Center - Navigation */}
    <div className="flex gap-3 sm:gap-5">
      <Link
        to="/post"
        className="px-4 py-2 bg-teal-500 hover:bg-teal-600 rounded-lg font-medium shadow-sm transition"
      >
        Post
      </Link>
      <Link
        to="/retrieve"
        className="px-4 py-2 bg-teal-500 hover:bg-teal-600 rounded-lg font-medium shadow-sm transition"
      >
        Retrieve
      </Link>
    </div>

    {/* Right - Auth buttons */}
    <div className="flex gap-3">
      {!user ? (
        <>
          <Link
            to="/login"
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg font-medium transition"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 bg-teal-500 hover:bg-teal-600 rounded-lg font-medium shadow-sm transition"
          >
            Register
          </Link>
        </>
      ) : (
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg font-medium shadow-sm transition"
        >
          Logout
        </button>
      )}
    </div>
  </nav>
);

}
