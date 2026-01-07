import { Link } from "react-router-dom";

const BookCard = ({ book, liked, onLike }) => {
  return (
    <div className="book-card">
      {/* LIKE */}
      <button className="like-btn" onClick={() => onLike(book._id)}>
        {liked ? "❤️" : "🤍"}
      </button>

      {/* CLICKABLE CARD */}
      <Link to={`/book/${book._id}`} className="book-link">
        <img
          src={book.image || "https://via.placeholder.com/200"}
          alt={book.title}
        />
        <h4 className="book-title">{book.title}</h4>
        <p className="book-author">{book.author}</p>
      </Link>
    </div>
  );
};

export default BookCard;
