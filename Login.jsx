import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Invalid login");
        return;
      }

      // ✅ SAVE LOGGED USER
      localStorage.setItem("loggedUser", JSON.stringify(data.user));

      // ✅ SAVE USER FOR ADMIN → VIEW USERS
      const existingUsers =
        JSON.parse(localStorage.getItem("users")) || [];

      const alreadyExists = existingUsers.find(
        (u) => u.email === data.user.email
      );

      if (!alreadyExists) {
        existingUsers.push(data.user);
        localStorage.setItem("users", JSON.stringify(existingUsers));
      }

      // ✅ ROLE BASED REDIRECT
      if (data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/welcome"); // 👈 welcome page for users
      }

    } catch (err) {
      alert("Server error");
      console.error(err);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-300">
      <form
        onSubmit={handleLogin}
        className="bg-amber-50 p-9 rounded-xl shadow-md w-2xl max-w-md"
      >
        <div className="flex justify-center mb-5">
          <img src={logo} alt="Logo" className="w-32 h-32" />
        </div>

        <h1 className="text-5xl font-semibold mb-6 text-center text-pink-600">
          Login
        </h1>

        <label className="block mb-2 font-semibold">Email</label>
        <input
          type="email"
          required
          onChange={(e) => setEmail(e.target.value)}
          className="border p-3 w-full rounded mb-4"
        />

        <label className="block mb-2 font-semibold">Password</label>
        <input
          type="password"
          required
          onChange={(e) => setPassword(e.target.value)}
          className="border p-3 w-full rounded mb-6"
        />

        <button
          type="submit"
          className="bg-pink-600 text-white w-full py-2 rounded-lg"
        >
          Login
        </button>

        <p className="text-center mt-4 text-sm">
          Don’t have an account?
          <Link to="/signup" className="text-pink-600 ml-1 font-semibold">
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
}
