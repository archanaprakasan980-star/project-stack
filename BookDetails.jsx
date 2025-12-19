import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [rentedBooks, setRentedBooks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/books")
      .then(res => res.json())
      .then(data => {
        const found = data.find(b => b._id === id);
        setBook(found);
      });

    setRentedBooks(JSON.parse(localStorage.getItem("rentedBooks")) || []);
  }, [id]);

  if (!book) {
    return <div className="text-center mt-20 text-2xl">Loading...</div>;
  }

  const isRented = rentedBooks.includes(book._id);

  const rentBook = () => {
    const updated = [...rentedBooks, book._id];
    setRentedBooks(updated);
    localStorage.setItem("rentedBooks", JSON.stringify(updated));
    alert("Book Rented!");
  };

  const returnBook = () => {
    const updated = rentedBooks.filter(id => id !== book._id);
    setRentedBooks(updated);
    localStorage.setItem("rentedBooks", JSON.stringify(updated));
    alert("Book Returned!");
  };

  return (
    <div className="min-h-screen bg-pink-200">
      <Navbar />

      <div className="max-w-6xl mx-auto p-10 grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* IMAGE */}
        <img
          src={`http://localhost:5000${book.image}`}
          alt={book.title}
          className="w-full rounded-xl shadow-2xl aspect-[2/3] object-cover"
        />

        {/* DETAILS */}
        <div className="space-y-5">
          <h1 className="text-5xl font-extrabold text-pink-800">
            {book.title}
          </h1>

          <p className="text-xl text-gray-700">
            by <span className="font-semibold">{book.author}</span>
          </p>

          <p className="text-lg">
            <strong>Genre:</strong> {book.genre}
          </p>

          <p className="text-lg">
            <strong>Year:</strong> {book.year}
          </p>

          <p className="text-gray-800 text-lg leading-relaxed">
            {book.description}
          </p>

          <p className="text-3xl text-green-700 font-bold">
            ₹{book.price} / 6 months
          </p>

          {isRented ? (
            <button
              onClick={returnBook}
              className="bg-red-600 text-white px-8 py-3 rounded-lg text-lg"
            >
              Return Book
            </button>
          ) : (
            <button
              onClick={rentBook}
              className="bg-pink-600 text-white px-8 py-3 rounded-lg text-lg"
            >
              Rent Book
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
