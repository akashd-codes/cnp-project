import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import React,{useState,useEffect} from "react";

function AdminDashboard() {
  const navigate = useNavigate();
  const admin = JSON.parse(localStorage.getItem("admin"));
  const [stats, setStats] = useState({
  totalNews: 0,
  studentNews: 0,
  teacherNews: 0,
  publishedNews: 0,
  draftNews: 0,
  totalCategories: 0
});

useEffect(() => {
  fetchStats();
}, []);

const fetchStats = async () => {
  try {
    const res = await api.get("/admin/stats");
    setStats(res.data);
  } catch (error) {
    console.log("Error fetching stats", error);
  }
};
  if (!admin) {
    navigate("/admin");
    return null;
  }

  const logout = () => {
    localStorage.removeItem("admin");
    navigate("/admin");
  };

  return (
    <div className="min-vh-100 bg-light">
      {/* Top Header */}
      <div
        className="py-4 text-white"
        style={{
          background: "linear-gradient(135deg, #7fe707, rgb(78, 60, 240))"
        }}
      >
        <div className="container d-flex justify-content-between align-items-center">
          <div>
            <h3 className="fw-bold mb-1">Campus News Portal</h3>
            <p className="mb-0 opacity-75">Admin Control Panel</p>
          </div>
          <div className="d-flex align-items-center">
            <span className="me-3">
              <i className="fas fa-user-shield me-1"></i>
              {admin.username}
            </span>
            <button
              onClick={logout}
              className="btn btn-sm"
style={{
  backgroundColor: "#18db59"
,
  color: "white",
  border: "none"
}}
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="container py-5">
        {/* Welcome Card */}
        <div className="card border-0 shadow-sm mb-5">
          <div className="card-body d-flex align-items-center justify-content-between">
            <div>
              <h4 className="fw-bold">Welcome back, {admin.username} 👋</h4>
              <p className="text-muted mb-0">
                Manage news, categories and publish announcements easily.
              </p>
            </div>
            <i className="fas fa-cogs fa-3x text-primary"></i>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="row g-3 mb-4">
  {/* Total News */}
  <div className="col-md-3 col-sm-6">
    <div
      className="card border-0 shadow-sm h-100"
      style={{
        borderRadius: "14px",
        background: "linear-gradient(135deg,#0d6efd,#4dabf7)",
        color: "#fff"
      }}
    >
      <div className="card-body p-3 text-center">
        <div className="mb-2 fs-4">📰</div>
        <h6 className="mb-1" style={{ fontSize: "13px" }}>Total News</h6>
        <h4 className="fw-bold mb-0">{stats.totalNews}</h4>
      </div>
    </div>
  </div>

  {/* Student News */}
  <div className="col-md-3 col-sm-6">
    <div
      className="card border-0 shadow-sm h-100"
      style={{
        borderRadius: "14px",
        background: "linear-gradient(135deg,#20c997,#63e6be)",
        color: "#fff"
      }}
    >
      <div className="card-body p-3 text-center">
        <div className="mb-2 fs-4">🎓</div>
        <h6 className="mb-1" style={{ fontSize: "13px" }}>Student News</h6>
        <h4 className="fw-bold mb-0">{stats.studentNews}</h4>
      </div>
    </div>
  </div>

  {/* Categories */}
  <div className="col-md-3 col-sm-6">
    <div
      className="card border-0 shadow-sm h-100"
      style={{
        borderRadius: "14px",
        background: "linear-gradient(135deg,#fd7e14,#ffa94d)",
        color: "#fff"
      }}
    >
      <div className="card-body p-3 text-center">
        <div className="mb-2 fs-4">📂</div>
        <h6 className="mb-1" style={{ fontSize: "13px" }}>Categories</h6>
        <h4 className="fw-bold mb-0">{stats.totalCategories}</h4>
      </div>
    </div>
  </div>

  {/* Teacher News */}
  <div className="col-md-3 col-sm-6">
    <div
      className="card border-0 shadow-sm h-100"
      style={{
        borderRadius: "14px",
        background: "linear-gradient(135deg,#6f42c1,#9c7af0)",
        color: "#fff"
      }}
    >
      <div className="card-body p-3 text-center">
        <div className="mb-2 fs-4">📚</div>
        <h6 className="mb-1" style={{ fontSize: "13px" }}>Teacher News</h6>
        <h4 className="fw-bold mb-0">{stats.teacherNews}</h4>
      </div>
    </div>
  </div>
</div>



        {/* Main Actions */}
        <div className="row g-4 justify-content-center">
          {/* Categories */}
          <div className="col-md-5">
            <div
              className="card border-0 shadow-lg h-100 text-center"
              style={{
                borderRadius: "15px",
                transition: "0.3s",
                background: "linear-gradient(135deg, #43cea2, #077e2b)",
                color: "white"
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <div className="card-body p-5">
                <i className="fas fa-tags fa-3x mb-3"></i>
                <h4 className="fw-bold">Manage Categories</h4>
                <p>Create, update and organize news categories.</p>
                <Link
                  to="/admin/categories"
                  className="btn btn-light fw-semibold px-4"
                >
                  Open Categories
                </Link>
              </div>
            </div>
          </div>

          {/* News */}
          <div className="col-md-5">
            <div
              className="card border-0 shadow-lg h-100 text-center"
              style={{
                borderRadius: "15px",
                transition: "0.3s",
                background: "linear-gradient(135deg, #667eea, #46f18e)",
                color: "white"
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <div className="card-body p-5">
                <i className="fas fa-newspaper fa-3x mb-3"></i>
                <h4 className="fw-bold">Manage News</h4>
                <p>Create, edit and publish campus news.</p>
                <Link
                  to="/admin/news"
                  className="btn btn-light fw-semibold px-4"
                >
                  Open News
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-5" style={{ color: "#64748b" }}>
  <small>© 2026 Campus News Portal | Admin Panel</small>
</div>

      </div>
    </div>
  );
}

export default AdminDashboard;
