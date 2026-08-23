import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [shake, setShake] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/admin/login", { username, password });
      localStorage.setItem("admin", JSON.stringify(res.data.admin));
      navigate("/admin/dashboard");
    } catch (err) {
  setError(err.response?.data?.message || "Invalid username or password");
  setShake(true);
  setTimeout(() => setShake(false), 500);
} finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{
        minHeight: "100vh",
        backgroundColor: "#eef2f7",
      }}
    >
      {/* Card width */}
      <div style={{ width: "380px" }}>
        <div
  className={`card shadow border-0 rounded-4 ${shake ? "shake" : ""}`}
  style={{
    minHeight: "440px",
    borderTop: "5px solid #0d6efd"
  }}
>
          <div className="card-body p-4">

            {/* Icon */}
            <div className="text-center mb-3">
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  background: "#0d6efd",
                  borderRadius: "60%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto",
                }}
              >
                <i className="fas fa-user-shield text-white fs-5"></i>
              </div>
            </div>

            {/* Title */}
            <h4 className="text-center fw-bold text-primary mb-1">
              Admin Login
            </h4>
            <p className="text-center text-muted mb-4">
              Login to manage campus news
            </p>

            {error && (
              <div className="alert alert-danger py-2 text-center">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin}>
              {/* Username */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Username</label>
                <input
                  type="text"
                  className="form-control rounded-3"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              {/* Password */}
              <div className="mb-4 position-relative">
  <label className="form-label fw-semibold">Password</label>
  <input
    type={showPassword ? "text" : "password"}
    className="form-control rounded-3"
    placeholder="Enter password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
  />
  <span
    style={{
      position: "absolute",
      right: "12px",
      top: "38px",
      cursor: "pointer",
      color: "#0d6efd"
    }}
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? "🙈" : "👁️"}
  </span>
</div>

              {/* Button */}
              <button
                type="submit"
                className="btn btn-primary w-100 rounded-3 fw-semibold"
                style={{ height: "42px" }}
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            {/* Default credentials */}
            <div className="text-center mt-4">
              <small className="text-muted">
                Default Login:
                <br />
                <b className="text-dark">admin / admin123</b>
              </small>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
