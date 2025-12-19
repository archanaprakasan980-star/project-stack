import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function AdminRents() {
  const [rents, setRents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/rents/all")
      .then(res => res.json())
      .then(data => setRents(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-pink-100">
      <Navbar />

      <h1 className="text-4xl font-bold text-center mt-10 text-pink-900">
        Rented Books (Admin)
      </h1>

      <div className="max-w-6xl mx-auto mt-10 bg-white shadow-lg rounded-xl p-6">
        <table className="w-full border-collapse">
          <thead className="bg-pink-300">
            <tr>
              <th className="p-3">User</th>
              <th className="p-3">Email</th>
              <th className="p-3">Book</th>
              <th className="p-3">Author</th>
              <th className="p-3">Rent Date</th>
            </tr>
          </thead>

          <tbody>
            {rents.map(r => (
              <tr key={r._id} className="border-b text-center">
                <td className="p-3">{r.userId?.name}</td>
                <td className="p-3">{r.userId?.email}</td>
                <td className="p-3">{r.bookId?.title}</td>
                <td className="p-3">{r.bookId?.author}</td>
                <td className="p-3">
                  {new Date(r.rentDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
