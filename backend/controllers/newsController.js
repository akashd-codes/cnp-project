import News from "../models/News.js";
import Category from "../models/Category.js";

// CREATE NEWS (Admin)
export const createNews = async (req, res) => {
  try {
    const { title, description, category,department, date, targetAudience } = req.body;

    const image = req.file ? req.file.filename : null;

    const news = new News({
      title,
      description,
      category,
      department,
      date,
      targetAudience,
      image
    });

    await news.save();
    res.status(201).json({ message: "News created successfully", news });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL NEWS (Admin)
export const getAllNews = async (req, res) => {
  try {
    const news = await News.find()
      .populate("category")
      .sort({ createdAt: -1 });

    res.status(200).json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET STUDENT NEWS
export const getStudentNews = async (req, res) => {
  try {
   const { category, date, department } = req.query;

let filter = {
  targetAudience: { $in: ["Student", "Both"] }
};

// category filter
if (category) {
  filter.category = category;
}

// department filter ✅
if (department) {
  filter.department = department;
}

// date filter (full day)
if (date) {
  filter.date = {
    $gte: new Date(date),
    $lt: new Date(date + "T23:59:59")
  };
}

const news = await News.find(filter)
  .populate("category")
  .sort({ date: -1 });

res.status(200).json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET TEACHER NEWS
export const getTeacherNews = async (req, res) => {
  try {
    const { category, date } = req.query;

    let filter = {
      targetAudience: { $in: ["Teacher", "Both"] }
    };

    if (category) filter.category = category;
    if (date) filter.date = new Date(date);

    const news = await News.find(filter)
      .populate("category")
      .sort({ createdAt: -1 });

    res.status(200).json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE NEWS
export const updateNews = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category,department, date, targetAudience } = req.body;

    let updateData = { title, description, category,department, date, targetAudience };

    if (req.file) {
      updateData.image = req.file.filename;
    }

    const updated = await News.findByIdAndUpdate(id, updateData, { new: true });

    res.status(200).json({ message: "News updated successfully", updated });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE NEWS
export const deleteNews = async (req, res) => {
  try {
    const { id } = req.params;
    await News.findByIdAndDelete(id);
    res.status(200).json({ message: "News deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
