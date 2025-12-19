import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function AdminRentedBooks() {
  const [rents, setRents] = useState([]);

  // ✅ PASTE THE useEffect HERE
 useEffect(() => {
  fetch("http://localhost:5000/api/rent/all")
    .then(async (res) => {
      const text = await res.text();   // 👈 IMPORTANT DEBUG
      console.log("RAW RESPONSE:", text);

      if (!res.ok) {
        throw new Error(text);
      }

      return JSON.parse(text);
    })
    .then(data => {
      console.log("ADMIN RENTS DATA:", data);
      setRents(data);
    })
    .catch(err => {
      console.error("FETCH ERROR:", err);
    });
}, []);

  // ✅ END HERE

  return (
    <div className="min-h-screen bg-pink-100">
      <Navbar />

      <h1 className="text-4xl font-bold text-center text-pink-700 mt-10">
        Rented Books (Admin)
      </h1>

      <div className="max-w-6xl mx-auto mt-10 bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full">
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
            {rents.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-6 text-gray-500">
                  No rented books yet
                </td>
              </tr>
            )}

            {rents.map(rent => (
              <tr key={rent._id} className="border-b text-center">
                <td className="p-3">{rent.userId?.name}</td>
                <td className="p-3">{rent.userId?.email}</td>
                <td className="p-3">{rent.bookId?.title}</td>
                <td className="p-3">{rent.bookId?.author}</td>
                <td className="p-3">
                  {new Date(rent.rentDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
