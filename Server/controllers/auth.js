import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import SibApiV3Sdk from "sib-api-v3-sdk";

const { CLIENT_URL, BREVO_API_NAME, BREVO_API_KEY } = process.env;

const defaultClient = SibApiV3Sdk.ApiClient.instance;
const apiKey = defaultClient.authentications["api-key"]; // Correct key name for authentication
apiKey.apiKey = BREVO_API_KEY;
const transactionalEmailsApi = new SibApiV3Sdk.TransactionalEmailsApi();

export const signin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) return res.status(400).json({ message: "All fields are required" });

  try {
    const foundUser = await User.findOne({ email }).exec();
    if (!foundUser) return res.status(400).json({ message: "Invalid Email address" });

    const isPasswordValid = await bcrypt.compare(password, foundUser.password);
    if (!isPasswordValid) return res.status(400).json({ message: "Invalid Password" });

    foundUser.lastLogin = new Date();
    foundUser.isActive = true; // Mark the foundUser as active upon login
    await foundUser.save();

    // Generate tokens
    const accessToken = generateAccessToken(foundUser);
    const refreshToken = generateRefreshToken(foundUser);

    // Save the refresh token in the user document
    foundUser.refreshToken = refreshToken;
    await foundUser.save();

    console.log(foundUser);
    res.status(200).json({
      success: true,
      email,
      accessToken,
      refreshToken,
      id: foundUser._id,
      password,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Failed to Signin!" });
  }
};

const generateAccessToken = (user) => {
  console.log("thirdfffffffff");

  return jwt.sign(
    {
      UserInfo: {
        id: user._id,
        email: user.email,
      },
    },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: "1d" }
  );
};

const generateRefreshToken = (user) => {
  return jwt.sign({ id: user._id }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: "7d" }); // Refresh token expires in 7 days
};

export const refreshToken = async (req, res) => {
  const { token } = req.params; // Expecting refresh token in the request body

  console.log("first");
  console.log(token);

  if (!token) return res.status(400).json({ message: "Refresh token required" });

  try {
    // Verify the refresh token
    const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || user.refreshToken !== token) {
      return res.status(403).json({ message: "Invalid refresh token" });
    }
    console.log("second");

    // Generate a new access token
    const accessToken = generateAccessToken(user);
    console.log("third");

    res.status(200).json({ email: user.email, accessToken, refreshToken: token, id: user._id });
  } catch (error) {
    console.error("Error refreshing token:", error);
    res.status(403).json({ message: "Invalid or expired refresh token" });
  }
};

export const newPassword = (req, res) => {
  const { id, token } = req.params;
  const { password, confirmPassword } = req.body;
  if (password !== confirmPassword) return res.status(400).json({ message: "Passwords do not match" });

  console.log("Reset Link clicked");
  jwt.verify(token, "jwt_secret_key", async (err) => {
    if (err) return res.json({ Status: "Error with token" });
    else {
      const hashedPwd = await bcrypt.hash(password, 10);
      User.findByIdAndUpdate({ _id: id }, { password: hashedPwd })
        .then((u) => res.status(200).json({ message: "Success!" }))
        .catch((err) => res.status(400).json({ message: "Error!" }));
    }
  });
};

export const generateResetToken = async (req, res) => {
  const { email } = req.body;

  if (!email) return res.status(400).json({ message: "Email field is required" });

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Email does not exist" });

  const token = jwt.sign({ email }, "jwt_secret_key", { expiresIn: "30m" });
  const resetLink = `${CLIENT_URL}/auth/new-password/${email}/${token}`;

  const emailData = {
    to: [{ email }],
    sender: { name: BREVO_API_NAME, email: "systems@officeplus.com.ng" },
    subject: "Reset your Password",
    htmlContent: `
        <p>Hello <b>${user.firstname}</b>,</p>
        <p>Thank you for signing up. Click the link below to reset your password:</p>
        <b>${resetLink}</b>
        <p>This link is valid for 30 minutes.</p>
        <p>If you did not apply to reset your password, please ignore this email.</p>
      `,
  };

  await transactionalEmailsApi.sendTransacEmail(emailData);

  res.status(200).json({
    message: "Reset instructions sent successfully",
  });
};

export const verifyResetToken = (req, res) => {
  const { password, confirmPassword, token, email } = req.body;
  console.log(req.body);
  if (password !== confirmPassword) return res.status(400).json({ message: "Passwords do not match" });

  console.log("Reset Link clicked");
  jwt.verify(token, "jwt_secret_key", async (err) => {
    if (err) return res.json({ message: "Error with token or token as expired" });
    else {
      const hashedPwd = await bcrypt.hash(password, 10);
      const user = await User.findOne({ email });
      if (!user) return res.status(403).json({ message: "User not found" });

      User.findByIdAndUpdate({ _id: user._id }, { password: hashedPwd })
        .then((u) => res.status(200).json({ email, password, message: "Password updated Success" }))
        .catch((err) => res.status(400).json({ message: "Error!" }));
    }
  });
};
