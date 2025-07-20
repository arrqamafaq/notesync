import express from "express";
import { UserService } from "../../core/application/services/UserSevice.js";
import { UserRepository } from "../../external/persistence/repository/UserRepository.js";
import { UserController } from "../controllers/UserController.js";
import { AuthenticationService } from "../../core/application/services/AuthenticationService.js";
import { AuthController } from "../controllers/AuthController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const userRouter = express.Router();

const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

const authService = new AuthenticationService(userRepository);
const authController = new AuthController(authService);

//public routes
userRouter.post("/register",userController.createUser);
userRouter.post("/login",authController.loginUser);

//procted routes
// userRouter.get("/users",authMiddleware,userController.getAllUsers);
userRouter.get("/me",authMiddleware,userController.getUserById);



export default userRouter;