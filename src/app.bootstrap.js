//builds server and connects to database
import express from "express";
import { PORT } from "../config/config.service.js";
import { authenticationDB } from "./DB/connection.db.js";
import {
  globalErrorHandling,
  NotFoundException,
} from "./common/utils/index.js";
import { authRouter, noteRouter, userRouter } from "./Modules/index.js";

const bootstrap = async () => {
  const app = express();
  app.use(express.json());
  await authenticationDB();

  app.get("/", async (req, res) => {
    res.json("Assignment-9!");
  });
  app.use("/users/auth", authRouter);
  app.use("/users", userRouter);
  app.use("/notes", noteRouter);
  app.all("{/*dummy}", async (req, res, next) => {
    NotFoundException({ message: "Route Not Found" });
  });

  app.use(globalErrorHandling);

  app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
  });
  return app;
};

export default bootstrap;
