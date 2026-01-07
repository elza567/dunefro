import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import BookCard from "../components/BookCard";
import "./HomePage.css";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [likedBooks, setLikedBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await api.get("/books");

        // backend returns { books, page, pages }
        setBooks(res.data.books || []);
      } catch (err) {
        console.error("Failed to load books", err);
      }
    };

    fetchBooks();
  }, []);

  const toggleLike = (bookId) => {
    setLikedBooks((prev) =>
      prev.includes(bookId)
        ? prev.filter((id) => id !== bookId)
        : [...prev, bookId]
    );
  };

  return (
    <div className="home-wrapper">
      <h1 className="main-heading">📚 All Books</h1>

      <Link to="/home" className="back-link">⬅ Back</Link>

      <div className="pinterest-grid">
        {books.length === 0 ? (
          <p>No books found</p>
        ) : (
          books.map((book) => (
            <BookCard
              key={book._id}
              book={book}
              liked={likedBooks.includes(book._id)}
              onLike={toggleLike}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Books;
