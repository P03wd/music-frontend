import { useEffect, useState } from "react";

const NewUploadMusic = () => {
  const backendUrl = "http://localhost:5000";

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  // Load categories
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await fetch(`${backendUrl}/categories`);
        if (!res.ok) throw new Error("Failed to fetch categories");

        const data = await res.json();

        if (!Array.isArray(data.categories)) {
          throw new Error("Invalid categories format");
        }

        setCategories(data.categories);
      } catch (err) {
        setError(err.message);
      }
    };

    loadCategories();
  }, []);

  // Upload handler
  const handleUpload = async () => {
    if (!file) {
      alert("Please select an audio file");
      return;
    }

    if (!selectedCategory) {
      alert("Please select a category");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);          // MUST be "file"
    formData.append("title", file.name);
    formData.append("category_id", selectedCategory);

    try {
      const res = await fetch(`${backendUrl}/tracks`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Upload failed");

      setResult(data);
      alert("✅ Track uploaded successfully");
    } catch (err) {
      alert("❌ Upload failed: " + err.message);
    }
  };

  return (
    <div style={styles.container}>
      <h1>Upload Music</h1>

      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      <div style={styles.formGroup}>
        <label>Category</label>
        <select
          style={styles.input}
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">Select category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name.trim()}
            </option>
          ))}
        </select>
      </div>

      <div style={styles.formGroup}>
        <label>Audio File</label>
        <input
          type="file"
          accept="audio/*"
          style={styles.input}
          onChange={(e) => setFile(e.target.files[0])}
        />
      </div>

      <button style={styles.button} onClick={handleUpload}>
        Upload
      </button>

      {result && (
        <div style={styles.result}>
          <pre>{JSON.stringify(result, null, 2)}</pre>
          {result.success && result.data?.[0]?.file_url && (
            <audio
              controls
              src={result.data[0].file_url}
              style={{ marginTop: "10px", width: "100%" }}
            />
          )}
        </div>
      )}
    </div>
  );
};

// Inline styles (from your HTML)
const styles = {
  container: {
    fontFamily: "Arial",
    maxWidth: "800px",
    margin: "0 auto",
    padding: "20px",
  },
  formGroup: {
    marginBottom: "15px",
  },
  input: {
    width: "100%",
    padding: "8px",
    marginTop: "5px",
  },
  button: {
    backgroundColor: "#4CAF50",
    color: "white",
    padding: "10px 15px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  result: {
    marginTop: "20px",
    padding: "10px",
    border: "1px solid #ddd",
    whiteSpace: "pre-wrap",
  },
};

export default NewUploadMusic;
