import { Router } from "express";
import {
  deleteLoggedInUser,
  getLoggedInUserProfile,
  updateUser,
} from "./user.service.js";
import {
  middleware,
  successResponse,
} from "../../common/utils/index.js";

const router = Router();
//3
router.patch("/", middleware, async (req, res, next) => {
  try {
    const id = req.user.id;
    const updatedUser = await updateUser(id, req.body);
    return successResponse({
      res,
      message: "User updated successfully!",
      status: 200,
      data: { updatedUser },
    });
  } catch (error) {
    next(error);
  }
});
//4
router.delete("/", middleware, async (req, res, next) => {
  try {
    const id = req.user.id;
    const deleted = await deleteLoggedInUser(id);
    return successResponse({
      res,
      status: 200,
      message: "User deleted successfully!",
      data: {
        deleted,
      },
    });
  } catch (error) {
    next(error);
  }
});

//5 get logged in user by id from token
router.get("/profile", middleware, async (req, res, next) => {
  try {
    const id = req.user.id;
    let profile = await getLoggedInUserProfile(id);

    return successResponse({
      res,
      status: 200,
      data: {
        profile,
      },
    });
  } catch (error) {
    next(error);
  }
});
export default router;
