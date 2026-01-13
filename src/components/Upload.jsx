import { useEffect, useState } from "react";

export default function Upload() {
  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/categories")
      .then((res) => res.json())
      .then((json) => {
        setCategories(json.data || []);
      })
      .catch(() => {
        setStatus("❌ Failed to load categories");
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !categoryId || !file) {
      setStatus("❌ Please fill all fields");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("category_id", categoryId);
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:5000/tracks", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Upload failed");
      }

      setStatus("✅ Track uploaded successfully");
      setTitle("");
      setCategoryId("");
      setFile(null);
    } catch (err) {
      setStatus("❌ " + err.message);
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 400 }}>
      <h2>Upload Track</h2>

      <form onSubmit={handleSubmit}>
        {/* TITLE */}
        <div style={{ marginBottom: 10 }}>
          <label>Title</label><br />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: "100%" }}
          />
        </div>

        {/* CATEGORY */}
        <div style={{ marginBottom: 10 }}>
          <label>Category</label><br />
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            style={{ width: "100%" }}
          >
            <option value="">-- Select Category --</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* FILE */}
        <div style={{ marginBottom: 10 }}>
          <label>MP3 File</label><br />
          <input
            type="file"
            accept="audio/mpeg"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </div>

        <button type="submit">Upload</button>
      </form>

      {status && <p style={{ marginTop: 10 }}>{status}</p>}
    </div>
  );
}
