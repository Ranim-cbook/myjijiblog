import { useState } from "react";
import PostCard from "../components/PostCard";
import { posts } from "../data/posts";

const categories = ["All", ...new Set(posts.map((p) => p.category))];

export default function News() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = posts.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main className="page blog-page">
      <div className="page-header">
        <h1 className="page-title">News & Posts</h1>
        <p className="page-sub">Thoughts, stories and ideas.</p>
      </div>

      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="pills">
        {categories.map((c) => (
          <button
            key={c}
            className={`pill ${activeCategory === c ? "active" : ""}`}
            onClick={() => setActiveCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="posts-grid">
          {filtered.map((p) => <PostCard key={p.id} post={p} />)}
        </div>
      ) : (
        <div className="empty-state">No posts found.</div>
      )}
    </main>
  );
}