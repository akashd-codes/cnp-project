import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

function ManageNews() {
  const navigate = useNavigate();

  const [newsList, setNewsList] = useState([]);
  const [categories, setCategories] = useState([]);
 const [department, setDepartment] = useState("");


  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    department: "",
    targetAudience: "Student",
    date: ""
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [editId, setEditId] = useState(null);



  // Protect route
  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (!admin) navigate("/admin");

    fetchNews();
    fetchCategories();
    fetchDepartment();
  }, []);

  const fetchNews = async () => {
    const res = await api.get("/news/all");
    setNewsList(res.data);
    
  };

  const fetchCategories = async () => {
    const res = await api.get("/categories");
    setCategories(res.data);
  };
  const fetchDepartment = async () => {
  const res = await api.get("/departments");
  setDepartment(res.data);
};


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const resetForm = () => {
    setForm({
      title: "",
      description: "",
      category: "",
      department: "",
      targetAudience: "Student",
      date: ""
    });
    setImage(null);
    setPreview(null);
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    for (let key in form) {
      data.append(key, form[key]);
    }
    if (image) data.append("image", image);

    try {
      if (editId) {
        await api.put(`/news/${editId}`, data);
        alert("News updated successfully");
      } else {
        await api.post("/news", data);
        alert("News created successfully");
      }
      resetForm();
      fetchNews();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving news");
    }
  };

  const handleEdit = (news) => {
    setForm({
      title: news.title,
      description: news.description,
      category: news.category._id,
      department: news.department?._id || "", // ✅ ADD
      targetAudience: news.targetAudience,
      date: news.date ? news.date.split("T")[0] : ""
    });
    setEditId(news._id);
    setPreview(
      news.image ? `http://localhost:5000/uploads/${news.image}` : null
    );
    setImage(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this news?")) return;
    await api.delete(`/news/${id}`);
    fetchNews();
  };

  return (
    <div className="container">
      <h3>Manage News</h3>

      <button
        className="btn btn-secondary mb-3"
        onClick={() => navigate("/admin/dashboard")}
        style={{
    background: "linear-gradient(90deg, #191738, #00d4ff)",
    color: "white",
    border: "none"
  }}
      >
        ⬅ Back to Dashboard
      </button>

      {/* Form */}
      <div className="card p-4 mb-4">
        <h5>{editId ? "Edit News" : "Create News"}</h5>
        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-2"
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <textarea
            className="form-control mb-2"
            name="description"
            placeholder="Description"
            rows="3"
            value={form.description}
            onChange={handleChange}
            required
          />

          <select
            className="form-control mb-2"
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>

          <select
            className="form-control mb-2"
            name="targetAudience"
            value={form.targetAudience}
            onChange={handleChange}
          >
            <option value="Student">Student</option>
            <option value="Teacher">Teacher</option>
            <option value="Both">Both</option>
          </select>
          <input
            type="date"
            className="form-control mb-2"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />

          <input
            type="file"
            className="form-control mb-2"
            onChange={handleImageChange}
          />

          {preview && (
            <img
              src={preview}
              alt="preview"
              style={{ width: "150px", marginBottom: "10px" }}
            />
          )}

          <button className="btn btn-primary">
            {editId ? "Update News" : "Create News"}
          </button>

          {editId && (
            <button
              type="button"
              className="btn btn-warning ms-2"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* News Table */}
      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>Image</th>
            <th>Title</th>
            <th>Category</th>
            <th>Audience</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {newsList.map((news) => (
            <tr key={news._id}>
              <td>
                {news.image && (
                  <img
                    src={`http://localhost:5000/uploads/${news.image}`}
                    width="80"
                  />
                )}
              </td>
              <td>{news.title}</td>
              <td>{news.category?.name}</td>
              <td>{news.targetAudience}</td>
              <td>{news.date.split("T")[0]}</td>
              <td>
                <button
                  onClick={() => handleEdit(news)}
                  className="btn btn-sm btn-info me-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(news._id)}
                  className="btn btn-sm btn-danger"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {newsList.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center">
                No news available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ManageNews;
