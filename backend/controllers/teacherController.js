import Teacher from "../models/Teacher.js";

export const teacherLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const teacher = await Teacher.findOne({ email, password });

    if (!teacher) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({
      message: "Login successful",
      teacher: {
        id: teacher._id,
        name: teacher.name,
        department: teacher.department
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
