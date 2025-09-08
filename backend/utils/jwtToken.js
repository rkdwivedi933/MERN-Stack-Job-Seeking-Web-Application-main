import jwt from "jsonwebtoken";

export const sendToken = (user, statusCode, res, message) => {
  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,  // ✅ secret yahan se aa rahi hai
    { expiresIn: "1d" }
  );

  res
    .status(statusCode)
    .cookie("token", token, {
      httpOnly: true,
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 din
    })
    .json({
      success: true,
      message,
      user,
      token,
    });
};
