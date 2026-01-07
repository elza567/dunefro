import React, { useState, useEffect } from "react";
import api from "../api/axios";
import "./Admin.css";

const AdminDashboard = () => {
  const [active, setActive] = useState(null);

  const handleToggle = (section) => {
    setActive((prev) => (prev === section ? null : section));
  };

  return (
    <>
      {/* HEADER */}
      <div className="header">
        <h1 className="heading"><strong>Admin Dashboard</strong></h1>
        <button className="logout" onClick={() => (window.location.href = "/")}>
          Logout
        </button>
      </div>

      {/* LAYOUT */}
      <div className="admin-layout">
        {/* LEFT MENU */}
        <div className="side-menu">
          <div className="dash-card" onClick={() => handleToggle("addBook")}>
            📘 Add Books
          </div>

          <div className="dash-card" onClick={() => handleToggle("users")}>
            👥 Manage Users
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="content-area">
          {active === "addBook" && <AddBook />}
          {active === "users" && <ManageUsers />}
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;

/* ================= ADD BOOK ================= */
const AddBook = () => {
  const [form, setForm] = useState({
    code: "",
    title: "",
    author: "",
    isbn: "",
    year: "",
    genre: "",
    price: "",
    img: "",
    review: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addBook = async () => {
    try {
      await api.post("/admin/books", form);
      alert("Book added successfully");
      setForm({
        code: "",
        title: "",
        author: "",
        isbn: "",
        year: "",
        genre: "",
        price: "",
        img: "",
        review: "",
      });
    } catch {
      alert("Failed to add book");
    }
  };

  return (
    <div className="container glass">
      <h2 className="page-title">Add Book</h2>

      <input name="code" placeholder="Book Code" value={form.code} onChange={handleChange} />
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
      <input name="author" placeholder="Author" value={form.author} onChange={handleChange} />
      <input name="isbn" placeholder="ISBN" value={form.isbn} onChange={handleChange} />
      <input name="year" placeholder="Publication Year" value={form.year} onChange={handleChange} />
      <input name="genre" placeholder="Genre" value={form.genre} onChange={handleChange} />
      <input name="price" placeholder="Price" value={form.price} onChange={handleChange} />
      <input name="img" placeholder="Image URL" value={form.img} onChange={handleChange} />
      <textarea name="review" placeholder="Review" value={form.review} onChange={handleChange} />

      <button className="primary" onClick={addBook}>
        Add Book
      </button>
    </div>
  );
};

/* ================= MANAGE USERS ================= */
const ManageUsers = () => {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const res = await api.get("/admin/users");
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const toggleBlock = async (id) => {
    await api.put(`/admin/users/${id}/toggle`);
    loadUsers();
  };

  const deleteUser = async (id) => {
    await api.delete(`/admin/users/${id}`);
    loadUsers();
  };

  return (
    <div className="container glass">
      <h2 className="page-title">Manage Users</h2>

      {users.length === 0 && <p>No users found</p>}

      {users.map((u) => (
        <div key={u._id} className="row">
          <span>{u.name}</span>

          <button onClick={() => toggleBlock(u._id)}>
            {u.isBlocked ? "Unblock" : "Block"}
          </button>

          <button
            style={{ background: "#e74c3c", color: "#fff" }}
            onClick={() => deleteUser(u._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

