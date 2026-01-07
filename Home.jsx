import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
import bookApi from "../api/bookApi";
import "./HomePage.css";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [likedBooks, setLikedBooks] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch all books
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await bookApi.get("/books");

        console.log("Books API response:", res.data);

        // ✅ Handle all possible response formats
        if (Array.isArray(res.data)) {
          setBooks(res.data);
        } else if (Array.isArray(res.data.books)) {
          setBooks(res.data.books);
        } else {
          setBooks([]);
        }
      } catch (err) {
        console.error("Failed to load books", err);
        setBooks([]);
      } finally {
        setLoading(false);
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

  // 🔹 Categories (SAFE)
  const categories = [
    "All",
    ...new Set(
      Array.isArray(books)
        ? books.map((b) => b.genre).filter(Boolean)
        : []
    ),
  ];

  // 🔹 Filter books
  const filterBooks = () => {
    let filtered = Array.isArray(books) ? books : [];

    if (activeCategory !== "All") {
      filtered = filtered.filter((b) => b.genre === activeCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter((b) =>
        b.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading books...</h2>;
  }

  return (
    <div className="home-wrapper">
      {/* HEADER */}
      <header className="header">
        <h1 className="brand">📚 BOOKHIVE</h1>
        <nav className="nav">
          <Link to="/home">Home</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/books">Books</Link>
          <Link to="/login">Logout</Link>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <h2>Read Your Favorite Books</h2>
          <p>Discover, like and explore books you love</p>
          <input
            className="hero-search"
            type="text"
            placeholder="Search books..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>

      {/* CATEGORY FILTER */}
      <div className="categories">
        {categories.map((cat) => (
          <button
            key={cat}
            className={cat === activeCategory ? "active" : ""}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* BOOK GRID */}
      <div className="pinterest-grid">
  {filterBooks().length === 0 ? (
    <p style={{ textAlign: "center" }}>No books found</p>
  ) : (
    filterBooks().map((book) => (
      <div key={book._id} className="book-card">
        {/* Like */}
        <button
          className="like-btn"
          onClick={() => toggleLike(book._id)}
        >
          {likedBooks.includes(book._id) ? "❤️" : "🤍"}
        </button>

        {/* CLICK → BOOK DETAILS */}
        <Link to={`/book/${book._id}`} className="book-link">
          <img
            src={book.image || "https://via.placeholder.com/200"}
            alt={book.title}
          />
          <h4 className="book-title">{book.title}</h4>
          <p className="book-author">{book.author}</p>
        </Link>
      </div>
    ))
  )}
</div>

      {/* CTA */}
      <section className="cta-section">
        <h2>Join the BOOKHIVE Community</h2>
        <p>To get personalized book recommendations!</p>
      </section>
    </div>
  );
};

export default Home;
