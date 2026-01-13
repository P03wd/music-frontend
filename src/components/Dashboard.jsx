import React, { useState, useEffect } from "react";

export default function Dashboard() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [trackTitle, setTrackTitle] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  // Fetch categories from backend
  useEffect(() => {
    fetch("http://localhost:5000/categories")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setCategories(data.data);
        else console.error("Failed to load categories:", data.error);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  // Handle file selection
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // Handle form submit
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!trackTitle || !selectedCategory || !file) {
      setMessage("Please provide title, category, and file.");
      return;
    }

    const formData = new FormData();
    formData.append("title", trackTitle);
    formData.append("category_id", selectedCategory);
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:5000/tracks", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.success) {
        setMessage("Track uploaded successfully!");
        setTrackTitle("");
        setSelectedCategory("");
        setFile(null);
      } else {
        setMessage("Upload failed: " + data.error);
      }
    } catch (err) {
      console.error(err);
      setMessage("Upload failed: " + err.message);
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "50px auto", fontFamily: "Arial" }}>
      <h2>Upload Track</h2>

      <form onSubmit={handleUpload}>
        {/* Track Title */}
        <div style={{ marginBottom: "15px" }}>
          <label>Track Title:</label>
          <input
            type="text"
            value={trackTitle}
            onChange={(e) => setTrackTitle(e.target.value)}
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>

        {/* Category Dropdown */}
        <div style={{ marginBottom: "15px" }}>
          <label>Category:</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          >
            <option value="">--Select Category--</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* File Upload */}
        <div style={{ marginBottom: "15px" }}>
          <label>Audio File (.mp3):</label>
          <input
            type="file"
            accept=".mp3"
            onChange={handleFileChange}
            style={{ width: "100%", marginTop: "5px" }}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Upload
        </button>
      </form>

      {/* Message */}
      {message && <p style={{ marginTop: "20px", color: "red" }}>{message}</p>}
    </div>
  );
}
