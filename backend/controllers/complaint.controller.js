import mongoose from "mongoose";
import Complaint from "../models/Complaint.js";

function badId(id) {
  return !mongoose.Types.ObjectId.isValid(id);
}

export async function createComplaint(req, res, next) {
  try {
    const complaint = await Complaint.create(req.body);
    return res.status(201).json(complaint);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }
    return next(error);
  }
}

export async function getComplaints(_req, res, next) {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    return res.status(200).json(complaints);
  } catch (error) {
    return next(error);
  }
}

export async function getComplaintById(req, res, next) {
  try {
    if (badId(req.params.id))
      return res.status(400).json({ message: "Invalid complaint id." });
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint)
      return res.status(404).json({ message: "Complaint not found." });
    return res.status(200).json(complaint);
  } catch (error) {
    return next(error);
  }
}

export async function updateComplaint(req, res, next) {
  try {
    if (badId(req.params.id))
      return res.status(400).json({ message: "Invalid complaint id." });
    const allowed = [
      "studentName",
      "rollNumber",
      "email",
      "category",
      "location",
      "description",
      "status",
    ];
    const changes = Object.fromEntries(
      Object.entries(req.body).filter(([key]) => allowed.includes(key)),
    );
    if (!Object.keys(changes).length)
      return res
        .status(400)
        .json({ message: "Provide at least one valid field to update." });
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      changes,
      { new: true, runValidators: true },
    );
    if (!complaint)
      return res.status(404).json({ message: "Complaint not found." });
    return res.status(200).json(complaint);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError")
      return res.status(400).json({ message: error.message });
    return next(error);
  }
}

export async function deleteComplaint(req, res, next) {
  try {
    if (badId(req.params.id))
      return res.status(400).json({ message: "Invalid complaint id." });
    const complaint = await Complaint.findByIdAndDelete(req.params.id);
    if (!complaint)
      return res.status(404).json({ message: "Complaint not found." });
    return res.status(200).json({ message: "Complaint deleted." });
  } catch (error) {
    return next(error);
  }
}
