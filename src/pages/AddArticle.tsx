import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase";
import "../styles/addArticle.css";
import TiptapEditor from "../components/TiptapEditor";

const AddArticle = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [author, setAuthor] = useState("");
  const [image, setImage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  //Upload Image 
  const uploadImage = async (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  if (!e.target.files || e.target.files.length === 0) return;

  try {
    setUploading(true);

    const file = e.target.files[0];

    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from("articles")
      .upload(fileName, file);

    if (error) throw error;

    const {
      data: { publicUrl },
    } = supabase.storage
      .from("articles")
      .getPublicUrl(fileName);

    setImage(publicUrl);
  } catch (error) {
    console.error(error);
    alert("Image upload failed.");
  } finally {
    setUploading(false);
  }
};

  const handlePublish = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);

    const { error } = await supabase
      .from("articles")
      .insert([
        {
          title,
          category,
          author,
          image,
          description,
          content,
        },
      ]);

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Article Published Successfully!");

    navigate("/admin");
  };

  return (
    <div className="add-article-page">
      <div className="add-article-box">
        <h1>Add New Article</h1>

        <form onSubmit={handlePublish}>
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
  type="file"
  accept="image/*"
  onChange={uploadImage}
/>

<p style={{ textAlign: "center", margin: "15px 0" }}>
  OR
</p>

<input
  type="text"
  placeholder="Paste Image URL"
  value={image}
  onChange={(e) => setImage(e.target.value)}
/>

{image && (
  <img
    src={image}
    alt="Preview"
    style={{
      width: "100%",
      marginTop: "20px",
      borderRadius: "12px",
      maxHeight: "300px",
      objectFit: "cover",
    }}
  />
)}
          <textarea
            placeholder="Short Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />

         <label>Article Content</label>

<TiptapEditor
  value={content}
  onChange={setContent}
/>

          <button type="submit">
            {loading ? "Publishing..." : "Publish Article"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddArticle;