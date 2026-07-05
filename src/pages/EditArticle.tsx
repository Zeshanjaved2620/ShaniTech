import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getArticles,
  updateArticle,
} from "../services/articleService";

const EditArticle = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [author, setAuthor] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    loadArticle();
  }, []);

  const loadArticle = async () => {
    try {
      const articles = await getArticles();

      const article = articles.find(
        (item) => item.id === Number(id)
      );

      if (!article) {
        alert("Article not found");
        navigate("/admin");
        return;
      }

      setTitle(article.title);
      setCategory(article.category);
      setAuthor(article.author);
      setImage(article.image);
      setDescription(article.description);
      setContent(article.content);
    } catch (error) {
      console.error(error);
      alert("Failed to load article");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setSaving(true);

      await updateArticle(Number(id), {
        title,
        category,
        author,
        image,
        description,
        content,
      });

      alert("Article updated successfully!");

      navigate("/admin");
    } catch (error) {
      console.error(error);
      alert("Failed to update article.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "80px" }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div className="add-article-page">
      <div className="add-article-box">

        <h1>Edit Article</h1>

        <form onSubmit={handleUpdate}>

          <input
            type="text"
            placeholder="Article Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />

          <textarea
            rows={4}
            placeholder="Description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
          />

          <textarea
            rows={12}
            placeholder="Article Content"
            value={content}
            onChange={(e) =>
              setContent(e.target.value)
            }
          />

          <button type="submit">
            {saving
              ? "Updating..."
              : "Update Article"}
          </button>

        </form>

      </div>
    </div>
  );
};

export default EditArticle;