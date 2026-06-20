import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import {
  getAdminJobs,
  getAllJobs,
  getJobById,
  postJob,
} from "../controllers/job.controller.js";

const router = express.Router();

// Admin
router.route("/post").post(isAuthenticated, postJob);

// Public
router.route("/get").get(getAllJobs);

// Admin
router.route("/getadminjobs").get(isAuthenticated, getAdminJobs);

// Student/Admin
router.route("/get/:id").get(isAuthenticated, getJobById);

export default router;