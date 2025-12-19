import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("loggedUser");
    navigate("/login");
  }

  return (
    <nav className="bg-pink-800 text-white p-4 flex justify-between items-center shadow-lg">
      <h1
        className="text-2xl font-bold cursor-pointer"
        onClick={() => navigate("/welcome")}
      >
        Library
      </h1>

      <div className="space-x-6 text-lg">
        {/* BOOKLIST */}
        <button
          onClick={() => navigate("/booklist")}
          className="hover:text-yellow-300"
        >
          Books
        </button>

        {/* PROFILE */}
        <button
          onClick={() => navigate("/profile")}
          className="hover:text-yellow-300"
        >
          Profile
        </button>

        {/* LOGOUT */}
        <button
          onClick={logout}
          className="bg-red-500 px-4 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
