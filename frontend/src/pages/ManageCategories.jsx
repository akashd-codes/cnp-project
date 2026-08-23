import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const navigate = useNavigate();

  // Protect route
  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (!admin) navigate("/admin");
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const res = await api.get("/categories");
    setCategories(res.data);
  };

  const addCategory = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      await api.post("/categories", { name });
      setName("");
      fetchCategories();
    } catch (err) {
      alert(err.response?.data?.message || "Error adding category");
    }
  };

  const deleteCategory = async (id) => {
    if (!window.confirm("Delete this category?")) return;
    await api.delete(`/categories/${id}`);
    fetchCategories();
  };

  return (
    <div className="container">
      <h3>Manage Categories</h3>
      <button
        className="btn btn-secondary mb-3"
        style={{ backgroundColor: "#e98707", color: "white" }}
        onClick={() => navigate("/admin/dashboard")}
      >
        ⬅ Back to Dashboard
      </button>

      <div className="card p-3 mb-4">
        <form onSubmit={addCategory} className="d-flex gap-2">
          <input
            className="form-control"
            placeholder="New Category Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <button className="btn btn-success">Add</button>
        </form>
      </div>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Category Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat, index) => (
            <tr key={cat._id}>
              <td>{index + 1}</td>
              <td>{cat.name}</td>
              <td>
                <button
                  onClick={() => deleteCategory(cat._id)}
                  className="btn btn-danger btn-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {categories.length === 0 && (
            <tr>
              <td colSpan="3" className="text-center">
                No categories found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ManageCategories;
