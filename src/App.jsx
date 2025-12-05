import React, { useEffect, useState } from "react";
import ImageSet from "./components/ImageSet";

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/images")
      .then((res) => res.json())
      .then((json) => {
        setData({
          name: json.name || "Untitled",
          count: json.count || (json.images ? json.images.length : 0),
          images: json.images || []
        });
      })
      .catch((err) => {
        console.error("Failed to fetch images API:", err);
        setData({
          name: "Product X",
          count: 0,
          images: []
        });
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <header className="header">
        <h1 className="site-title">Upload Image</h1>
      </header>

      <main className="main">
        {loading ? (
          <div className="loading">Loading…</div>
        ) : (
          <ImageSet {...data} />
        )}
      </main>
    </div>
  );
}
