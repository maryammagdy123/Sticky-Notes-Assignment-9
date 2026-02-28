import jwt from "jsonwebtoken";
import { JWT_SECRET_KEY } from "../../../../config/config.service.js";

export const generateToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET_KEY, { expiresIn: "2h" });
};
//this function generates token and return it

export const verifyToken = (token, secretKey = JWT_SECRET_KEY) => {
  return jwt.verify(token, secretKey);
};
