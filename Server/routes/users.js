import express from "express";
const router = express.Router();
import * as users from "../controllers/users.js";
import verifyJWT from "../middleware/verifyJWT.js";

router.use(verifyJWT);

router.route("/").get(users.getAllUsers).patch(users.updateUser);
router.route("/profile/:userId").get(users.getUser);
router.route("/enroll").post(users.enrollUsersToWordpress);
router.route("/:userId").delete(users.deleteUser);

export default router;
