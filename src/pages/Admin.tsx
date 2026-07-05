import {
  FiHome,
  FiFileText,
  FiUsers,
  FiBarChart2,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import {
  getArticles,
  deleteArticle,
} from "../services/articleService";
import "../styles/admin.css";

const Admin = () => {
  const { user, logout } = useAuth();
  const [articles, setArticles] = useState<any[]>([]);
const [loading, setLoading] = useState(true);


//Edit Article 
const loadArticles = async () => {
  try {
    const data = await getArticles();
    setArticles(data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  loadArticles();
}, []);

//Delete Article Function 

const handleDelete = async (id: number) => {
  const ok = window.confirm(
    "Are you sure you want to delete this article?"
  );

  if (!ok) return;

  try {
    await deleteArticle(id);
    loadArticles();

    alert("Article deleted successfully!");
  } catch (error) {
    console.error(error);
    alert("Failed to delete article.");
  }
};

  return (

    <div className="admin">

      {/* Sidebar */}

      <aside className="sidebar">

        <h2 className="logo">
          ZESHAN
          <span>TECH</span>
        </h2>

        <nav>

          <a href="#" className="active">
            <FiHome />
            Dashboard
          </a>

          <Link to="/admin/add-article">
  <FiFileText />
  Add Article
</Link>

          <a href="#">
            <FiUsers />
            Users
          </a>

          <a href="#">
            <FiBarChart2 />
            Analytics
          </a>

          <a href="#">
            <FiSettings />
            Settings
          </a>

        </nav>

        <button
          className="logout"
          onClick={logout}
        >
          <FiLogOut />
          Logout
        </button>

      </aside>

      {/* Main */}

      <main className="dashboard">

        <div className="topbar">

          <div>

            <h1>Admin Dashboard</h1>

            <p>
              Welcome back,
              <strong>
                {" "}
                {user?.displayName || user?.email}
              </strong>
            </p>

          </div>

          <img
            src={
              user?.photoURL ||
              "https://ui-avatars.com/api/?name=Admin"
            }
            alt="profile"
            className="avatar"
          />

        </div>

        <div className="cards">

          <div className="card">
            <h2>260</h2>
            <p>Articles</p>
          </div>

          <div className="card">
            <h2>48K</h2>
            <p>Readers</p>
          </div>

          <div className="card">
            <h2>120</h2>
            <p>Bookmarks</p>
          </div>

          <div className="card">
            <h2>89</h2>
            <p>Comments</p>
          </div>

        </div>

       <div className="recent">
  <h2>Published Articles</h2>

  {loading ? (
    <p>Loading...</p>
  ) : (
    articles.map((article) => (
      <div
        key={article.id}
        className="article-row"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 0",
          borderBottom: "1px solid #333",
        }}
      >
        <div>
          <h3>{article.title}</h3>
          <p>{article.category}</p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
          }}
        >
          <Link to={`/admin/edit/${article.id}`}>
            ✏️ Edit
          </Link>

          <button
            onClick={() =>
              handleDelete(article.id)
            }
          >
            🗑 Delete
          </button>
        </div>
      </div>
    ))
  )}
</div>

      </main>

    </div>
  );
};

export default Admin;