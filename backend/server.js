import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import complaintRoutes from "./routes/complaint.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(",") || true }));
app.use(express.json({ limit: "1mb" }));
app.get("/", (_req, res) =>
  res.json({ message: "Campus Facility Complaint API is running." }),
);
app.use("/api/complaints", complaintRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use((req, res) =>
  res
    .status(404)
    .json({ message: `Route not found: ${req.method} ${req.originalUrl}` }),
);
app.use((error, _req, res, _next) => {
  console.error(error.message);
  res
    .status(500)
    .json({ message: "Server error. Check the backend terminal." });
});

try {
  await connectDB();
  app.listen(port, () => console.log(`API ready at http://localhost:${port}`));
} catch (error) {
  console.error(`Backend could not start: ${error.message}`);
  process.exit(1);
}
