import { useEffect, useState } from "react";
import api from "../api/axios";
import NewsCard from "../components/NewsCard";

function TeacherDashboard() {
  const [news, setNews] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    fetchCategories();
    fetchNews();
  }, []);

  const fetchCategories = async () => {
    const res = await api.get("/categories");
    setCategories(res.data);
  };

  const fetchNews = async () => {
    const res = await api.get("/news/teacher", {
      params: { category, date }
    });
    setNews(res.data);
  };

  return (
    <div className="container mt-4">
      {/* Page Header */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h3 className="fw-bold mb-1">Teacher News</h3>
          <p className="text-muted mb-0">
            View announcements and updates for teachers
          </p>
        </div>
        <span className="badge bg-primary fs-6 px-3 py-2">
          {news.length} News
        </span>
      </div>

      {/* Filter Card */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-header bg-light fw-semibold">
          🔍 Filter News
        </div>
        <div className="card-body">
          <div className="row g-3 align-items-end">
            <div className="col-md-4">
              <label className="form-label fw-semibold">Category</label>
              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">Date</label>
              <input
                type="date"
                className="form-control"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div className="col-md-4">
              <button
                onClick={fetchNews}
                className="btn btn-primary w-100 fw-semibold"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* News Section */}
      {news.length === 0 ? (
        <div className="alert alert-info text-center">
          No news available for selected filters.
        </div>
      ) : (
        <div className="row">
          {news.map((n) => (
            <div key={n._id} className="col-md-6 col-lg-4 mb-4">
              <NewsCard news={n} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TeacherDashboard;
