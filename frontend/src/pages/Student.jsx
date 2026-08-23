import { useEffect, useState } from "react";
import api from "../api/axios";
import NewsCard from "../components/NewsCard";

function Student() {
  const student = JSON.parse(localStorage.getItem("student")); 
  // optional: if you later store department in student

  const [news, setNews] = useState([]);
  const [categories, setCategories] = useState([]);
  const [department, setDepartment] = useState([]);

  const [filters, setFilters] = useState({
    category: "",
    department: "",
    date: ""
  });

  useEffect(() => {
    fetchCategories();
    fetchDepartment();
    fetchNews();
  }, []);

  // auto refresh when filter changes
  useEffect(() => {
    fetchNews();
  }, [filters]);

  const fetchCategories = async () => {
    const res = await api.get("/categories");
    setCategories(res.data);
  };

  const fetchDepartment = async () => {
    const res = await api.get("/departments");
    setDepartment(res.data);
  };

  const fetchNews = async () => {
    const res = await api.get("/news/student", {
      params: filters
    });
    setNews(res.data);
  };

  return (
    <div className="container mt-4">

      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h3 className="fw-bold mb-1">🎓 Student News</h3>
          <p className="text-muted mb-0">
            Department-wise announcements for students
          </p>
        </div>
        <span className="badge bg-success fs-6 px-3 py-2">
          {news.length} News
        </span>
      </div>

      {/* Filters */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-header bg-light fw-semibold">
          🎯 Filter News
        </div>

        <div className="card-body">
          <div className="row g-3">

            {/* Category */}
            <div className="col-md-4">
              <label className="form-label fw-semibold">Category</label>
              <select
                className="form-select"
                value={filters.category}
                onChange={(e) =>
                  setFilters({ ...filters, category: e.target.value })
                }
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            {/* Date */}
            <div className="col-md-4">
              <label className="form-label fw-semibold">Date</label>
              <input
                type="date"
                className="form-control"
                value={filters.date}
                onChange={(e) =>
                  setFilters({ ...filters, date: e.target.value })
                }
              />
            </div>

          </div>
        </div>
      </div>

      {/* News */}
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

export default Student;
