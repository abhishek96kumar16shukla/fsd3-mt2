import Complaint from "../models/Complaint.js";

export async function getDashboard(req, res, next) {
  try {
    const [total, pending, inProgress, resolved] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: "Pending" }),
      Complaint.countDocuments({ status: "In Progress" }),
      Complaint.countDocuments({ status: "Resolved" }),
    ]);
    return res.status(200).json({ total, pending, inProgress, resolved });
  } catch (error) {
    return next(error);
  }
}
