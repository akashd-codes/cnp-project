import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function TeacherLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/teacher/login", {
        username,
        password
      });

      localStorage.setItem("teacher", JSON.stringify(res.data.teacher));
      navigate("/teacher/dashboard");
    } catch (err) {
      setError("Invalid username or password");
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{
        minHeight: "100vh",
        background: "#f4f6f9"
      }}
    >
      <div className="card border-0 shadow-sm" style={{ width: "380px", borderRadius: "12px" }}>
        
        {/* Header */}
        <div
          className="text-center text-white py-3"
          style={{
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            borderTopLeftRadius: "12px",
            borderTopRightRadius: "12px"
          }}
        >
          <div
            className="mx-auto mb-2"
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#667eea",
              fontSize: "28px",
              fontWeight: "bold"
            }}
          >
            📚
          </div>
          <h5 className="mb-0">Teacher Login</h5>
          <small className="opacity-75">Access your dashboard</small>
        </div>

        {/* Body */}
        <div className="card-body p-4">
          {error && (
            <div className="alert alert-danger py-2 text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Username</label>
              <input
                className="form-control"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="mb-4 password-wrapper">
  <label className="form-label fw-semibold">Password</label>

  <input
    type={showPassword ? "text" : "password"}
    className={`form-control rounded-3 password-input ${
      showPassword ? "animate" : ""
    }`}
    placeholder="Enter password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
  />

  <span
    className="eye-icon"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? "😄" : "🧠"}
  </span>
</div>


            <button
              className="btn w-100 fw-semibold"
              style={{
                background: "linear-gradient(135deg, #667eea, #764ba2)",
                color: "#fff"
              }}
            >
              Login
            </button>
          </form>

          <div className="text-center mt-3">
            <small className="text-muted">
              Default: <b>teacher / teacher123</b>
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeacherLogin;
