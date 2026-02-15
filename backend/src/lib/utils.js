import jwt from "jsonwebtoken";

export const generateToken = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

 
  const domain = process.env.NODE_ENV === "development" 
    ? undefined 
    : process.env.COOKIE_DOMAIN || undefined;

  res.cookie("jwt", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000, 
    httpOnly: true, 
    sameSite: process.env.NODE_ENV === "development" ? "lax" : "none", // Use 'none' for cross-site in production
    secure: process.env.NODE_ENV !== "development",
    path: "/",
    domain: domain
  });

  return token;
};
