
import { verifyToken } from "../Security/token.js";
export const middleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });   
    }
    //.split(" ")[1]
    const token = authHeader;

    const decoded = verifyToken(token);

    req.user = decoded;
    //req.user.id
    

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
