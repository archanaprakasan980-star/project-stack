import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    place: "",
    age: "",
    email: "",
    education: "",
    phone: "",
    password: "",
    terms: false,
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(e) {
  e.preventDefault();

  if (!form.terms) {
    alert("Please accept Terms & Conditions");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: form.name,
        place: form.place,
        age: Number(form.age),
        email: form.email,
        education: form.education,
        phone: form.phone,
        password: form.password
      })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Signup failed");
      return;
    }

    alert("Signup successful! Please login now.");
    navigate("/login");

  } catch (err) {
    console.error("FETCH ERROR:", err);
    alert("Network / Server error");
  }
}


  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-200">
      <form
        className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
        onSubmit={handleSubmit}
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-pink-700">
          Sign Up
        </h2>

        <input name="name" placeholder="Name" className="border p-2 w-full mb-3" onChange={handleChange} required />
        <input name="place" placeholder="Place" className="border p-2 w-full mb-3" onChange={handleChange} required />
        <input name="age" type="number" placeholder="Age" className="border p-2 w-full mb-3" onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" className="border p-2 w-full mb-3" onChange={handleChange} required />
        <input name="education" placeholder="Education" className="border p-2 w-full mb-3" onChange={handleChange} />
        <input name="phone" placeholder="Phone Number" className="border p-2 w-full mb-3" onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" className="border p-2 w-full mb-3" onChange={handleChange} required />

        <label className="flex items-center text-sm mb-4">
          <input
            type="checkbox"
            name="terms"
            className="mr-2"
            checked={form.terms}
            onChange={handleChange}
          />
          I agree that if a book is not returned or damaged, a fine will be charged.
        </label>

        <button className="bg-pink-700 text-white w-full py-3 rounded-lg hover:bg-pink-500">
          Sign Up
        </button>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <a href="/login" className="text-pink-900 font-semibold">Login</a>
        </p>
      </form>
    </div>
  );
}
