// import { useEffect, useState } from "react";

// const UploadSong = () => {
//   const [categories, setCategories] = useState([]);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const loadCategories = async () => {
//       try {
//         console.log("📡 Calling backend...");

//         const res = await fetch("http://localhost:5000/categories");

//         console.log("📥 Response status:", res.status);

//         if (!res.ok) {
//           throw new Error("HTTP error " + res.status);
//         }

//         const data = await res.json();
//         console.log("✅ Backend data:", data);

//         setCategories(data.categories || []);
//       } catch (err) {
//         console.error("❌ Fetch failed:", err);
//         setError(err.message);
//       }
//     };

//     loadCategories();
//   }, []);
  
  
//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Upload Music</h2>

//       {error && (
//         <p style={{ color: "red" }}>
//           Cannot load categories: {error}
//         </p>
//       )}

//       <p>Categories loaded: {categories.length}</p>

//       <select>
//         <option value="">Select category</option>
//         {categories.map(cat => (
//           <option key={cat.id} value={cat.id}>
//             {cat.name}
//           </option>
//         ))}
//       </select>
//     </div>
//   );
// };

// export default UploadSong;




