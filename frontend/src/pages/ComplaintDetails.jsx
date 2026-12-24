import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge.jsx";
import {
  getComplaint,
  updateComplaint,
} from "../services/complaint.service.js";

export default function ComplaintDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [nextStatus, setNextStatus] = useState("In Progress");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getComplaint(id)
      .then((data) => {
        setItem(data);
        setNextStatus(
          data.status === "In Progress" ? "Resolved" : "In Progress",
        );
      })
      .catch((err) => setError(err.message));
  }, [id]);

  async function saveStatus() {
    try {
      const updated = await updateComplaint(id, { status: nextStatus });
      setItem(updated);
      setNextStatus(
        updated.status === "In Progress" ? "Resolved" : "In Progress",
      );
      setMessage("Status updated.");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  if (error && !item)
    return (
      <section className="panel">
        <p className="alert error">{error}</p>
        <Link to="/complaints">← Back to complaints</Link>
      </section>
    );
  if (!item) return <section className="panel">Loading complaint…</section>;

  return (
    <section className="panel detail-panel">
      <Link className="text-link" to="/complaints">
        ← All complaints
      </Link>
      <div className="detail-heading">
        <div>
          <p className="eyebrow">COMPLAINT DETAILS</p>
          <h1>{item.category} issue</h1>
        </div>
        <StatusBadge status={item.status} />
      </div>
      <p className="detail-description">{item.description}</p>
      <div className="detail-grid">
        <div>
          <span>Student</span>
          <strong>{item.studentName}</strong>
        </div>
        <div>
          <span>Roll number</span>
          <strong>{item.rollNumber}</strong>
        </div>
        <div>
          <span>Email</span>
          <strong>{item.email}</strong>
        </div>
        <div>
          <span>Location</span>
          <strong>{item.location}</strong>
        </div>
        <div>
          <span>Submitted</span>
          <strong>{new Date(item.createdAt).toLocaleString()}</strong>
        </div>
        <div>
          <span>Last updated</span>
          <strong>{new Date(item.updatedAt).toLocaleString()}</strong>
        </div>
      </div>
      <div className="status-editor">
        <label>
          Set status
          <select
            value={nextStatus}
            onChange={(e) => setNextStatus(e.target.value)}
          >
            <option>In Progress</option>
            <option>Resolved</option>
          </select>
        </label>
        <button className="button primary" onClick={saveStatus}>
          Update status
        </button>
      </div>
      {message && <p className="alert success">{message}</p>}
      {error && <p className="alert error">{error}</p>}
    </section>
  );
}
