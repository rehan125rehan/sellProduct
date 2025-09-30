// import jwt from "jsonwebtoken";

// const isAuthenticated = async (req, res, next) => {
//   try {
//     const token = req.cookies.token;
//     if (!token) {
//       return res.status(401).json({
//         message: "User not authenticated",
//         success: false,
//       })
//     }
//     const decode = await jwt.verify(token, process.env.SECRET_KEY);
//     if (!decode) {
//       return res.status(401).json({
//         message: "Invalid token",
//         success: false
//       })
//     };
//     req.id = decode.userId;
//     next();
//   } catch (error) {
//     console.log(error);
//   }
// }
// export default isAuthenticated;
import jwt from "jsonwebtoken";

const isAuthenticated = (req, res, next) => {
  try {
    let token;

    // ✅ First try cookie
    if (req.cookies?.token) {
      token = req.cookies.token;
    }
    // ✅ Then try Authorization header
    else if (req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        message: "User not authenticated",
        success: false,
      });
    }

    const decode = jwt.verify(token, process.env.SECRET_KEY);

    // Debug log
    console.log("Decoded token:", decode);

    // ✅ Save userId from token into req.id
    req.id = decode.userId;

    if (!req.id) {
      return res.status(401).json({
        message: "Token valid but userId missing",
        success: false,
      });
    }

    next();
  } catch (error) {
    console.error("Auth error:", error.message);
    return res.status(401).json({ message: "Invalid or expired token", success: false });
  }
};

export default isAuthenticated;
