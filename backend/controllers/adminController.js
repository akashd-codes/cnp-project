import Admin from "../models/Admin.js";
import News from "../models/News.js";
import Category from "../models/Category.js";

export const adminLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    const admin = await Admin.findOne({ username, password });

    if (!admin) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    res.status(200).json({
      message: "Login successful",
      admin: {
        id: admin._id,
        username: admin.username
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getStats = async (req, res) => {
  try {
    const totalNews = await News.countDocuments();

    const studentNews = await News.countDocuments({
      targetAudience: { $in: ["Student", "Both"] }
    });

    const teacherNews = await News.countDocuments({
      targetAudience: { $in: ["Teacher", "Both"] }
    });

    const publishedNews = await News.countDocuments({ status: "Published" });
    const draftNews = await News.countDocuments({ status: "Draft" });

    const totalCategories = await Category.countDocuments();

    res.json({
      totalNews,
      studentNews,
      teacherNews,
      publishedNews,
      draftNews,
      totalCategories
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch dashboard statistics" });
  }
};
