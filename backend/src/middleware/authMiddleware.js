import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
export async function authMiddleware(req, res, next) {
  const secretKey = process.env.jwt;
  const token = req.cookies?.jwt;
  if (!token) {
    return res.status(401).json({ message: "access denied no token provided" });
  }
  try {
    const decode = jwt.verify(token, secretKey);
    req.user = decode;
    // console.log(req.user);
    next();
  } catch (error) {
    //Incase of expired jwt or invalid token kill the token and clear the cookie
    // res.clearCookie("token");
    res.clearCookie("jwt",{
      httpOnly: true,
      sameSite: "lax",
       secure: false
    });
    console.log("Auth error:", error);
    console.log("middleware/authmiddleare.js/authMiddleare()-->", error);
    res.status(500).json({ message: "error in middleware" });
  }
}


export  function autherize(...allowedUser) {
  return (req, res, next) => {
    if (!req.user || !allowedUser.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };
};


