import { useMemo, useState } from "react";
import { useArticles } from "../hooks/useArticles";
import { FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";

const Articles = () => {
  const { articles, loading } = useArticles();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const categories = [
    "All",
    "Artificial Intelligence",
    "Cybersecurity",
    "Web Development",
    "Cloud & DevOps",
    "Gadgets",
    "Startups",
  ];

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchCategory =
        filter === "All" || article.category === filter;

      const matchSearch =
  article.title
    .toLowerCase()
    .includes(search.toLowerCase()) ||
  article.description
    .toLowerCase()
    .includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [search, filter, articles]);
      if (loading) {
  return (
    <section id="articles">
      <div className="wrap">
        <h2>Loading articles...</h2>
      </div>
    </section>
  );
}

  return (
    <section id="articles">
        <div className="search-wrapper">
  <FiSearch className="search-icon" />

  <input
    type="text"
    placeholder="Search articles..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="search-input"
  />
</div>
      <div className="wrap">
        {/* Header */}
        <div className="section-head reveal">
          <h2>Latest from the desk</h2>

          <p>
            Fresh writing across AI, security, web engineering
            and hardware.
          </p>

          {/* SEARCH + FILTER UI */}
          <div className="filter-bar">
            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />

            <div className="filter-buttons">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={
                    filter === cat ? "active-filter" : ""
                  }
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
        

        {/* GRID */}
    
        <div className="grid">
          {filteredArticles.map((article, index) => (
            <div
              key={index}
              className="article-card reveal"
              style={
                {
                  "--cat-color": article.color,
                } as React.CSSProperties
              }
            >
              <div className="card-meta">
                <span className="cat-pill">
                  {article.category}
                </span>

                <span className="card-date">
                  {new Date(article.created_at).toLocaleDateString()}
                </span>
              </div>

              <h4>{article.title}</h4>
              <p>{article.description}</p>

              <div className="card-footer">
  <span>{article.read_time} read</span>

  <Link
    to={`/article/${article.slug}`}
    className="read-link"
  >
    Read <span className="arrow">→</span>
  </Link>
</div>
            </div>

            
          ))}
        </div>
      </div>
    </section>
  );
};

export default Articles;