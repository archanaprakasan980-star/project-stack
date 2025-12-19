import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function BookList() {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [likedBooks, setLikedBooks] = useState([]);
  const [ratings, setRatings] = useState({});
  const [search, setSearch] = useState("");
  const [showLikedOnly, setShowLikedOnly] = useState(false);
  const [showRentedOnly, setShowRentedOnly] = useState(false);
  const [rentedBooks, setRentedBooks] = useState([]);

  const loggedUser = JSON.parse(localStorage.getItem("loggedUser") || "null");

  /* 🔹 LOAD BOOKS */
  useEffect(() => {
    fetch("http://localhost:5000/api/books")
      .then(res => res.json())
      .then(data => setBooks(data))
      .catch(err => console.error(err));
  }, []);

  /* 🔹 LOAD RENTED BOOKS FROM BACKEND */
  useEffect(() => {
    if (!loggedUser) return;

    fetch(`http://localhost:5000/api/rents/user/${loggedUser._id}`)
      .then(res => res.json())
      .then(data => {
        const ids = data.map(r => r.bookId._id);

        setRentedBooks(ids);
      })
      .catch(err => console.error(err));
  }, [loggedUser]);

  /* 🔹 LOAD LOCAL STORAGE */
  useEffect(() => {
    setLikedBooks(JSON.parse(localStorage.getItem("likedBooks")) || []);
    setRatings(JSON.parse(localStorage.getItem("ratings")) || {});
  }, []);

  /* ❤️ LIKE */
  const toggleLike = (bookId) => {
    const updated = likedBooks.includes(bookId)
      ? likedBooks.filter(id => id !== bookId)
      : [...likedBooks, bookId];

    setLikedBooks(updated);
    localStorage.setItem("likedBooks", JSON.stringify(updated));
  };

  /* 📦 RENT (FIXED URL) */
  const rentBook = async (book) => {
  if (!loggedUser) {
    alert("Please login first");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/rent/rent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId: loggedUser._id,
        bookId: book._id
      })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Rent failed");
      return;
    }

    setRentedBooks(prev => [...prev, book._id]);
    alert("Book Rented Successfully!");
  } catch (err) {
    console.error(err);
    alert("Server Error");
  }
};


 const returnBook = async (bookId) => {
  try {
    const res = await fetch("http://localhost:5000/api/rents/return", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: loggedUser._id,
        bookId
      })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Return failed");
      return;
    }

    setRentedBooks(prev => prev.filter(id => id !== bookId));
    alert("Book Returned!");
  } catch (err) {
    console.error(err);
    alert("Server Error");
  }
};


  /* 🔍 FILTER */
  const filteredBooks = books.filter(book => {
    const text = search.toLowerCase();
    const matchesSearch =
      book.title?.toLowerCase().includes(text) ||
      book.author?.toLowerCase().includes(text);

    const matchesLiked = !showLikedOnly || likedBooks.includes(book._id);
    const matchesRented = !showRentedOnly || rentedBooks.includes(book._id);

    return matchesSearch && matchesLiked && matchesRented;
  });

  return (
    <div className="min-h-screen bg-pink-200">
      <Navbar />

      <h1 className="text-7xl font-extrabold text-center mt-10 text-pink-900">
        Book List
      </h1>

      {/* SEARCH */}
      <div className="flex justify-center mt-6">
        <input
          className="w-full max-w-lg p-3 rounded-lg shadow bg-white"
          placeholder="Search books..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* FILTERS */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={() => { setShowLikedOnly(!showLikedOnly); setShowRentedOnly(false); }}
          className="bg-pink-400 text-white px-4 py-2 rounded-lg"
        >
          Liked ❤️
        </button>

        <button
          onClick={() => { setShowRentedOnly(!showRentedOnly); setShowLikedOnly(false); }}
          className="bg-pink-400 text-white px-4 py-2 rounded-lg"
        >
          Rented 📚
        </button>
      </div>

      {/* BOOK GRID */}
      <div className="grid grid-cols-5 md:grid-cols-3 xl:grid-cols-5 gap-8 p-10">
        {filteredBooks.map(book => (
          <div key={book._id} className="bg-white rounded-xl p-5 shadow relative">

            <button
              onClick={() => toggleLike(book._id)}
              className="absolute top-3 right-3 text-3xl"
            >
              {likedBooks.includes(book._id) ? "❤️" : "🤍"}
            </button>

            <img
              onClick={() => navigate(`/book/${book._id}`)}
              src={book.image ? `http://localhost:5000${book.image}` : "https://via.placeholder.com/300x450"}
              className="w-full aspect-[2/3] object-cover rounded-lg cursor-pointer"
              alt={book.title}
            />

            <h2 className="text-xl font-bold text-pink-400 mt-2">
              {book.title}
            </h2>

            <p className="text-gray-600">By {book.author}</p>

            {rentedBooks.includes(book._id) ? (
              <button
                disabled
                className="w-full mt-4 bg-gray-400 text-white p-2 rounded"
              >
                Rented
              </button>
            ) : (
              <button
                onClick={() => rentBook(book)}
                className="w-full mt-4 bg-pink-400 text-white p-2 rounded"
              >
                Rent Book
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
