import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { theme, setTheme } = useContext(ThemeContext);
  const toggleTheme = () => {
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("custom");
    else setTheme("light");
  };
  return (
    
    <nav
      className="navbar navbar-expand-lg navbar-dark shadow-sm"
      style={{
        background: "linear-gradient(90deg, #00d4ff, #020024)",
        height: "90px",
      }}
    > 
      <div className="container h-100 d-flex align-items-center">
        {/* Brand */}
        <Link className="navbar-brand fw-bold fs-5 d-flex align-items-center" to="/">
          <span
            className="me-2 d-flex align-items-center justify-content-center rounded"
            style={{
              background: "linear-gradient(#5312ca, #76d806)",
              color: "#fdf6f6",
              width: "55px",
              height: "50px",
              fontWeight: "bold",
            }}
          >
            SBP
          </span>
          Campus News Portal
        </Link>
     {/* 🌗 Theme Toggle Button (Rounded Icon Only) */}
      <div>
<button
  onClick={toggleTheme}
  className="btn theme-btn d-flex align-items-center justify-content-center"
  style={{
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    backgroundColor: "#ffffff",
    border: "none",
    fontSize: "18px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
    cursor: "pointer"
  }}
  title="Change Theme"
>
  {theme === "light" && "🌞"}
  {theme === "dark" && "🌙"}
  {theme === "custom" && "🎨"}
</button> </div>


        {/* Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <div className="ms-auto d-flex align-items-center gap-2">

            <Link
              className="btn d-flex align-items-center justify-content-center"
              to="/"
              style={{
                width: "110px",
                height: "40px",
                backgroundColor: "#db077c",
                color: "#000",
                fontSize: "14px",
              }}
            >
              🎓 Student
            </Link>

            <Link
              className="btn d-flex align-items-center justify-content-center"
              to="/teacher/login"
              style={{
                width: "110px",
                height: "38px",
                backgroundColor: "#05aa29",
                color: "#000",
                fontSize: "14px",
              }}
            >
              📚 Teacher
            </Link>

            <Link
              className="btn fw-semibold d-flex align-items-center justify-content-center"
              to="/admin"
              style={{
                width: "110px",
                height: "38px",
                fontSize: "14px",
                backgroundColor: "#ffc107",
                color: "#000",
                boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
              }}
            >
              🔐 Admin
            </Link>

          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
