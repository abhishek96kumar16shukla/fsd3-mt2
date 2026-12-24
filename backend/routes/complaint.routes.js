import { Router } from "express";
import {
  createComplaint,
  deleteComplaint,
  getComplaintById,
  getComplaints,
  updateComplaint,
} from "../controllers/complaint.controller.js";

const router = Router();
router.route("/").post(createComplaint).get(getComplaints);
router
  .route("/:id")
  .get(getComplaintById)
  .put(updateComplaint)
  .delete(deleteComplaint);
export default router;
