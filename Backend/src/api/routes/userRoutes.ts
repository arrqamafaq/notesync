import express from "express";
import { UserService } from "../../core/application/services/UserSevice.js";
import { UserRepository } from "../../external/persistence/repository/UserRepository.js";
import { UserController } from "../controllers/UserController.js";

const userRouter = express.Router();

const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

userRouter.post("/register",userController.createUser);
userRouter.get("/users",userController.getAllUsers);
userRouter.get("/:id",userController.getUserById);



export default userRouter;