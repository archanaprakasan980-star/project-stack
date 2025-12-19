import { useState } from "react";

export default function AddBook() {
  const [newBook, setNewBook] = useState({
    id: Date.now(),
    title: "",
    author: "",
    genre: "",
    price: "",
    available: true,
    description: "",
    image: "",
  });

  function handleSubmit(e) {
    e.preventDefault();

    const books = JSON.parse(localStorage.getItem("adminBooks") || "[]");

    books.push(newBook);
    localStorage.setItem("adminBooks", JSON.stringify(books));

    alert("Book Added Successfully!");
  }

  return (
    <div className="min-h-screen bg-purple-200 p-10 flex justify-center">
      <form className="bg-white p-10 rounded-xl shadow-xl w-full max-w-lg" onSubmit={handleSubmit}>
        <h1 className="text-3xl font-bold text-purple-700 text-center mb-6">
          Add New Book
        </h1>

        <input
          type="text"
          placeholder="Title"
          className="p-2 w-full border mb-4 rounded"
          onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
        />

        <input
          type="text"
          placeholder="Author"
          className="p-2 w-full border mb-4 rounded"
          onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
        />

        <input
          type="text"
          placeholder="Genre"
          className="p-2 w-full border mb-4 rounded"
          onChange={(e) => setNewBook({ ...newBook, genre: e.target.value })}
        />

        <input
          type="number"
          placeholder="Price"
          className="p-2 w-full border mb-4 rounded"
          onChange={(e) => setNewBook({ ...newBook, price: e.target.value })}
        />

        <input
          type="text"
          placeholder="Image URL"
          className="p-2 w-full border mb-4 rounded"
          onChange={(e) => setNewBook({ ...newBook, image: e.target.value })}
        />

        <textarea
          placeholder="Description"
          className="p-2 w-full border mb-4 rounded"
          onChange={(e) => setNewBook({ ...newBook, description: e.target.value })}
        />

        <button className="w-full bg-green-600 text-white p-2 rounded-lg hover:bg-green-700">
          Add Book
        </button>
      </form>
    </div>
  );
}
