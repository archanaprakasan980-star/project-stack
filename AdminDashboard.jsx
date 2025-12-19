import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("loggedUser");
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-pink-100 flex flex-col items-center justify-center">
      
      <h1 className="text-4xl font-bold text-pink-700 mb-10">
        Admin Dashboard
      </h1>

      {/* ✅ BUTTON STACK — NO CLASH */}
      <div className="flex flex-col space-y-6">

        <button
          onClick={() => navigate("/admin/manage-books")}
          className="bg-pink-700 text-white px-10 py-3 w-64 rounded-lg text-lg hover:bg-pink-800"
        >
          Manage Books
        </button>

        <button
          onClick={() => navigate("/admin/users")}
          className="bg-green-600 text-white px-10 py-3 w-64 rounded-lg text-lg hover:bg-green-700"
        >
          View Users
        </button>

        <button
          onClick={() => navigate("/admin/rents")}
          className="bg-orange-600 text-white px-10 py-3 w-64 rounded-lg text-lg hover:bg-orange-700"
        >
          Rent History
        </button>

        <button
          onClick={logout}
          className="bg-red-600 text-white px-10 py-3 w-64 rounded-lg text-lg hover:bg-red-700"
        >
          Logout
        </button>

      </div>
    </div>
  );
}
