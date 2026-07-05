import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getArticleBySlug } from "../services/articleService";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../Firebase";

const ArticleDetail = () => {
  const [article, setArticle] = useState<any>(null);
  const { user } = useAuth();
  const { slug } = useParams();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadArticle = async () => {
      try {
        if (!slug) return;

        const data = await getArticleBySlug(slug);
        setArticle(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadArticle();
  }, [slug]);

  const saveArticle = async () => {
    if (!user) {
      alert("Please login first.");
      return;
    }

    if (!article) return;

    try {
      await setDoc(
        doc(
          db,
          "users",
          user.uid,
          "savedArticles",
          article.id.toString()
        ),
        article
      );

      alert("Article saved successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to save article.");
    }
  };

  if (loading) {
    return (
      <div className="wrap" style={{ padding: "100px 0" }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="wrap" style={{ padding: "100px 0" }}>
        <h2>Article not found</h2>
        <Link to="/">Go Back</Link>
      </div>
    );
  }

  return (
    <div className="wrap" style={{ padding: "100px 0", maxWidth: "900px" }}>
      <Link to="/" style={{ color: "#59E8C4" }}>
        ← Back
      </Link>

      {article.image && (
        <img
          src={article.image}
          alt={article.title}
          style={{
            width: "100%",
            marginTop: "30px",
            borderRadius: "16px",
            objectFit: "cover",
          }}
        />
      )}

      <h1 style={{ marginTop: "30px" }}>{article.title}</h1>

      <p style={{ color: "#999", marginTop: "10px" }}>
        {article.category} •{" "}
        {new Date(article.created_at).toLocaleDateString()} •{" "}
        {article.read_time}
      </p>

      <p style={{ marginTop: "25px", fontSize: "18px" }}>
        {article.description}
      </p>

      <div
        style={{
          marginTop: "30px",
          lineHeight: "1.9",
          fontSize: "17px",
        }}
        dangerouslySetInnerHTML={{
          __html: article.content,
        }}
      />

      <button
        className="save-btn"
        onClick={saveArticle}
        style={{ marginTop: "40px" }}
      >
        ❤️ Save Article
      </button>
    </div>
  );
};

export default ArticleDetail;