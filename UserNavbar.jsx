import { useNavigate } from "react-router-dom";

export default function UserNavbar() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("loggedUser");
    navigate("/login");
  }

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="backdrop-blur-md bg-white/60 border-b border-white/30 shadow-lg">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

          {/* LOGO / BRAND */}
          <h1
            onClick={() => navigate("/welcome")}
            className="text-3xl font-extrabold tracking-wide cursor-pointer 
                       text-pink-900 hover:text-pink-700 transition duration-300"
          >
            Readoria
          </h1>

          {/* NAV LINKS */}
          <div className="flex items-center gap-8 text-lg font-semibold">

            <button
              onClick={() => navigate("/booklist")}
              className="relative group"
            >
              <span className="text-pink-800 group-hover:text-pink-600 transition">
                Books
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-pink-600
                               group-hover:w-full transition-all duration-300"></span>
            </button>

            <button
              onClick={() => navigate("/profile")}
              className="relative group"
            >
              <span className="text-pink-800 group-hover:text-pink-600 transition">
                Profile
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-pink-600
                               group-hover:w-full transition-all duration-300"></span>
            </button>

            {/* LOGOUT BUTTON */}
            <button
              onClick={logout}
              className="ml-4 px-5 py-2 rounded-full font-semibold 
                         bg-gradient-to-r from-red-500 to-pink-500
                         text-white shadow-lg hover:scale-105 
                         transition-transform duration-300"
            >
              Logout
            </button>

          </div>
        </div>
      </div>
    </nav>
  );
}
