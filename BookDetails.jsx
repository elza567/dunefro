import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";
import "./BookDetails.css";
import bookApi from "../api/bookApi";

export default function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [error, setError] = useState("");
  const [liked, setLiked] = useState(false);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        console.log("Fetching book id:", id);

        const res = await bookApi.get(`/books/${id}`);

        console.log("Book response:", res.data);

        setBook(res.data);

        // backend uses reviews, not comments
        setComments(res.data.reviews || []);
      } catch (err) {
        console.error("Failed to load book", err);
        setError("Book not found");
      }
    };

    fetchBook();
  }, [id]);

  if (error) {
    return <h2 style={{ textAlign: "center" }}>{error}</h2>;
  }

  if (!book) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div className="details-wrapper">
      <Link to="/home" className="back-link">⬅ Back</Link>

      <div className="details-card">
        <img
          src={book.image || "https://via.placeholder.com/300"}
          alt={book.title}
          className="book-img"
        />

        <div className="info">
          <h1 className="book-title">{book.title}</h1>

          <div className="meta">
            <p><span>Author:</span> {book.author}</p>
            <p><span>Category:</span> {book.category}</p>
            <p><span>Publisher:</span> {book.publisher}</p>
            <p><span>ISBN:</span> {book.isbn}</p>
          </div>

          <h2 className="price">₹ {book.price}</h2>

          <p className={`status ${book.stock > 0 ? "available" : "not"}`}>
            {book.stock > 0 ? "Available" : "Out of Stock"}
          </p>

          <div className="description">
            <h3>Description</h3>
            <p>{book.description}</p>
          </div>

          <div className="actions">
            <button className="like-btn" onClick={() => setLiked(!liked)}>
              {liked ? "❤️" : "🤍"}
            </button>
          </div>

          <div className="rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star}>
                {star <= (book.rating || 0) ? "★" : "☆"}
              </span>
            ))}
          </div>

          <div className="comment">
            <h3>Reviews</h3>

            {comments.length === 0 && <p>No reviews yet</p>}

            <ul className="comment-list">
              {comments.map((r, i) => (
                <li key={i}>{r.comment}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="bottom-nav">
        <button onClick={() => navigate(-1)}>◀</button>
      </div>
    </div>
  );
}
