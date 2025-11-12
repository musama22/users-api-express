import express from "express";
import {
  getUsers,
  addUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";
import { userSchema } from "../validations/userValidation.js";

const router = express.Router();

router.get("/", getUsers);
router.post(
  "/",
  async (req, res, next) => {
    try {
      await userSchema.validateAsync(req.body);
      next();
    } catch (err) {
      res.status(400).json({ message: err.details[0].message });
    }
  },
  addUser
);

router.put("/:id", updateUser);
router.delete("/:id", deleteUser);
export default router;
