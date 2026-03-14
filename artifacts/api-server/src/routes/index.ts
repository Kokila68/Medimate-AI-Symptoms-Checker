import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import profileRouter from "./profile";
import symptomsRouter from "./symptoms";
import remindersRouter from "./reminders";
import blogsRouter from "./blogs";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/profile", profileRouter);
router.use("/symptoms", symptomsRouter);
router.use("/reminders", remindersRouter);
router.use("/blogs", blogsRouter);

export default router;
