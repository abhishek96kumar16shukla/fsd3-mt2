import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../services/dashboard.service.js";

const cards = [
  ["total", "Total complaints", "blue"],
  ["pending", "Pending", "amber"],
  ["inProgress", "In progress", "violet"],
  ["resolved", "Resolved", "green"],
];

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboardStats()
      .then(setStats)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <>
      <section className="hero-row">
        <div>
          <p className="eyebrow">CAMPUS FACILITIES</p>
          <h1>Complaint dashboard</h1>
          <p className="muted">
            Track facility issues and keep students updated.
          </p>
        </div>
        <Link className="button primary" to="/submit">
          + Submit a complaint
        </Link>
      </section>
      {error && (
        <p className="alert error">
          {error} · Start the backend and check your database connection.
        </p>
      )}
      <section className="stats-grid">
        {cards.map(([key, label, color]) => (
          <article className={`stat-card ${color}`} key={key}>
            <span>{label}</span>
            <strong>{stats[key] ?? 0}</strong>
            <small>Live from complaint records</small>
          </article>
        ))}
      </section>
      <section className="panel dashboard-note">
        <div>
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Every report helps improve campus</h2>
          <p className="muted">
            Submit a clear location and description. You can check the status
            from the complaints list.
          </p>
        </div>
        <Link className="text-link" to="/complaints">
          View all complaints →
        </Link>
      </section>
    </>
  );
}
