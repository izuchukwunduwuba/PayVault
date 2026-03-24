import User from "../models/User.js";
import axios from "axios";
import bcrypt from "bcrypt";

const WORDPRESS_URL = "https://learning.lassod.com";

// Function to enroll users via WordPress API
export const enrollUsersToWordpress = async (req, res) => {
  const { email, password, courses, first_name, last_name, avatar, phone_number } = req.body;
  console.log("Request Data:", req.body);

  if (!email || !password || !courses || !Array.isArray(courses)) {
    return res.status(400).json({ success: false, message: "Invalid request data" });
  }

  try {
    // Call the custom WordPress API to create user and enroll courses
    const response = await axios.post(`${WORDPRESS_URL}/wp-json/mongo-wp/v1/create-user/`, {
      email,
      password,
      courses,
      first_name,
      last_name,
      avatar,
      phone_number,
    });

    console.log("Response from WP:", response.data);

    return res.status(200).json({
      success: true,
      data: response.data,
      message: "User successfully created and enrolled in courses.",
    });
  } catch (error) {
    console.error("Enrollment Error:", error.response?.data || error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to create user or enroll in courses",
      error: error.response?.data || error.message,
    });
  }
};

export const getAllUsers = async (_req, res) => {
  try {
    const users = await User.find({ password: { $exists: true, $ne: null } })
      .sort({ createdAt: -1 })
      .lean();

    if (!users?.length) return res.status(400).json({ message: "No users with passwords found" });

    res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getUser = async (req, res) => {
  const { userId } = req.params;
  console.log("first");
  try {
    const user = await User.findById(userId).lean();
    if (!user) return res.status(400).json({ message: "No user found" });
    const cohortCounts = await courseCountdown();
    console.log(cohortCounts);
    res.json({
      ...user,
      cohortCounts,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const postAUser = async () => {
  const email = "testuser6@gmail.com";
  const password = "1234";

  const duplicateEmail = await User.findOne({ email }).collation({ locale: "en", strength: 2 }).lean().exec();
  if (duplicateEmail) return console.log("Email address already exist!");

  console.log(email);
  try {
    const hashedPwd = await bcrypt.hash(password, 10);
    const user = await User.create({
      email,
      password: hashedPwd,
    });
    user.lastLogin = new Date();
    user.isActive = true;
    if (user) {
      await user.save();
      return console.log("New usercreated");
    }
  } catch (error) {
    console.log(error);
  }
};

export const updateUser = async (req, res) => {
  const {
    userId,
    firstname,
    lastname,
    phone,
    passwordReset,
    avatar,
    isPasswordReset,
    matricNo,
    courses,
    gender,
    dob,
    isSubmit,
  } = req.body;

  console.log(req.body);
  if (!userId) return res.status(400).json({ message: "ID field is required" });

  const user = await User.findById(userId).exec();
  if (!user) return res.status(400).json({ message: "User not found" });

  if (firstname) user.firstname = firstname;
  if (lastname) user.lastname = lastname;
  if (isPasswordReset !== undefined) user.isPasswordReset = isPasswordReset;
  if (isSubmit !== undefined) user.isSubmit = isSubmit;
  if (phone) user.phone = phone;
  if (passwordReset) {
    const { password, confirmPassword } = passwordReset?.passwordReset || {};

    // 🔥 Ensure password exists
    if (!password || !confirmPassword) {
      return res.status(400).json({ success: false, message: "Password fields are required." });
    }

    // 🔥 Ensure password and confirmPassword match
    if (password !== confirmPassword) {
      return res.status(400).json({ success: false, message: "Passwords do not match." });
    }
    user.pass = password;
    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;
  }
  if (avatar) user.avatar = avatar;
  if (matricNo) user.matricNo = matricNo;
  if (dob) user.dob = dob;
  if (gender) user.gender = gender;
  if (Array.isArray(courses) && courses.length > 0) user.courses = courses.flat();
  console.log(user);
  await user.save();

  // Cohort capacity tracking
  const cohortCounts = await courseCountdown();

  res.json({
    _id: userId,
    firstname: user.firstname,
    lastname: user.lastname,
    email: user.email,
    phone: user.phone,
    gender: user.gender,
    matricNo: user.matricNo,
    dob: user.dob,
    isActive: user.isActive,
    isSubmit: user.isSubmit,
    avatar: user.avatar,
    pass: user.pass,
    courses: user.courses,
    cohortCounts,
  });
};

export const deleteUser = async (req, res) => {
  const { userId } = req.params;

  if (!userId) return res.status(400).json({ message: "User ID is required" });

  const user = await User.findById(userId).exec();
  if (!user) return res.status(400).json({ message: "User not found!" });

  await Course.deleteMany({ userId });

  await user.deleteOne();

  res.json({
    message: "User and all associated projects have been deleted from the platform",
  });
};

const courseCountdown = async () => {
  // Initialize cohort capacity for each course
  const cohortCounts = {
    Leadership: { title: "Leadership", 1: 400, 2: 400, 3: 400, 4: 400, 5: 400 },
    "Graphic Design": { title: "Graphic Design", 1: 400, 2: 400, 3: 400 },
    "Web Design": { title: "Web Design", 1: 400, 2: 400, 3: 400 },
  };

  // Define valid course titles
  const validCourses = Object.keys(cohortCounts);

  // Fetch all users
  const users = await User.find({});

  // Loop through each user and update cohort counts
  users.forEach((user) => {
    user.courses.forEach((course) => {
      if (
        validCourses.includes(course.title) && // Check if the course is valid
        cohortCounts[course.title][course.cohort] !== undefined // Ensure cohort exists
      ) {
        cohortCounts[course.title][course.cohort] = Math.max(0, cohortCounts[course.title][course.cohort] - 1); // Reduce count
      }
    });
  });

  return Object.values(cohortCounts); // ✅ Return structured array
};
