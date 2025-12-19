import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { books as originalBooks } from "../data/books";

export default function ManageBooks() {
  const navigate = useNavigate();
  const [bookData, setBookData] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("adminBooks"));
    if (saved) setBookData(saved);
    else setBookData(originalBooks);
  }, []);

  function saveBooks(updated) {
    setBookData(updated);
    localStorage.setItem("adminBooks", JSON.stringify(updated));
  }

  function updatePrice(id, price) {
    const updated = bookData.map((b) =>
      b.id === id ? { ...b, price: Number(price) } : b
    );
    saveBooks(updated);
  }

  function toggleAvailability(id) {
    const updated = bookData.map((b) =>
      b.id === id ? { ...b, available: !b.available } : b
    );
    saveBooks(updated);
  }

  function deleteBook(id) {
    const updated = bookData.filter((b) => b.id !== id);
    saveBooks(updated);
  }

  return (
    <div className="p-6 min-h-screen bg-purple-100">
      <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-10
               bg-gradient-to-r from-purple-600 to-pink-500
               bg-clip-text text-transparent drop-shadow-lg">
  Manage Books
</h1>


      {/* ✅ ADD BOOK BUTTON */}
      <div className="flex justify-end mb-6">
        <button
          onClick={() => navigate("/admin/add-book")}
          className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700"
        >
          + Add New Book
        </button>
      </div>

      {/* ✅ RESPONSIVE GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-6 gap-8">
        {bookData.map((book) => (
          <div
            key={book.id}
            className="bg-white shadow-xl rounded-xl overflow-hidden"
          >
            {/* ✅ PERFECT BOOK IMAGE SIZE */}
            <img
              src={book.image}
              alt={book.title}
              className="w-full aspect-[2/3] object-cover"
            />

            {/* CONTENT */}
            <div className="p-5">
              <h2 className="text-lg font-bold">{book.title}</h2>
              <p className="text-gray-600">{book.author}</p>

              {/* Price */}
              <label className="block mt-4 font-semibold">Price (₹)</label>
              <input
                type="number"
                defaultValue={book.price}
                onBlur={(e) => updatePrice(book.id, e.target.value)}
                className="w-full p-2 border rounded"
              />

              {/* Availability */}
              <button
                className={`w-full mt-4 p-2 rounded text-white ${
                  book.available ? "bg-green-600" : "bg-gray-500"
                }`}
                onClick={() => toggleAvailability(book.id)}
              >
                {book.available ? "Available" : "Unavailable"}
              </button>

              {/* Delete */}
              <button
                onClick={() => deleteBook(book.id)}
                className="w-full mt-2 bg-red-600 p-2 text-white rounded"
              >
                Delete Book
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
