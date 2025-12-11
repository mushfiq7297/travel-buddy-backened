import { Router } from "express";
import { UserControllers } from "./user.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { createUserZodSchema, updateUserZodSchema } from "./user.validation";
import { checkAuth } from "../../middlewares/checkAuth";
import { Role } from "./user.interface";

const router = Router();

router.post(
  "/register",
  validateRequest(createUserZodSchema),
  UserControllers.createUser
);
router.get("/all-users",  UserControllers.getAllUsers);
router.get(
  "/me",
  checkAuth(Role.USER, Role.ADMIN),
  UserControllers.getMe
);

router.get(
  "/:id",
  checkAuth(Role.ADMIN),
  UserControllers.getSingleUser
);

router.patch(
  "/:id",
  checkAuth(Role.USER, Role.ADMIN),
  validateRequest(updateUserZodSchema),
  UserControllers.updateUser
);

export const UserRoutes = router;