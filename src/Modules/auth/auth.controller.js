import { Router } from "express";
import { login, signup } from "./auth.service.js";
import { generateToken, successResponse } from "../../common/utils/index.js";

const router = Router();
//1
router.post("/signup", async (req, res, next) => {
  try {
    let createdUser = await signup(req.body);

    return successResponse({
      res,
      status: 201,
      message: "User created successfully",
      data: createdUser,
    });
  } catch (error) {
    next(error);
  }
});

//2
router.post("/login", async (req, res, next) => {
  try {
    const user = await login(req.body);
    const token = generateToken({ id: user._id });
    console.log(user);

    return successResponse({
      res,
      status: 200,
      message: "User Logged in successfully",
      data: { token: token },
    });
  } catch (error) {
    next(error);
  }
});
export default router;
