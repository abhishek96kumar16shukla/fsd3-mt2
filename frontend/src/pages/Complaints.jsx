import { useCallback, useEffect, useMemo, useState } from "react";
import ComplaintList from "../components/ComplaintList.jsx";
import { getComplaints } from "../services/complaint.service.js";

const categories = [
  "All categories",
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];
const statuses = ["All statuses", "Pending", "In Progress", "Resolved"];

export default function Complaints() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [status, setStatus] = useState("All statuses");
  const [error, setError] = useState("");

  const load = useCallback(
    () =>
      getComplaints()
        .then(setItems)
        .catch((err) => setError(err.message)),
    [],
  );
  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(
    () =>
      items.filter(
        (item) =>
          item.rollNumber.toLowerCase().includes(query.trim().toLowerCase()) &&
          (category === "All categories" || item.category === category) &&
          (status === "All statuses" || item.status === status),
      ),
    [items, query, category, status],
  );

  return (
    <>
      <section className="hero-row">
        <div>
          <p className="eyebrow">RECORDS</p>
          <h1>All complaints</h1>
          <p className="muted">
            Search, filter, open details, or remove a report.
          </p>
        </div>
      </section>
      <section className="panel">
        <div className="filter-row">
          <label className="search-label">
            Search roll number
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. CSE12034"
            />
          </label>
          <label>
            Category
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Status
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              {statuses.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        </div>
        {error && <p className="alert error">{error}</p>}
        <ComplaintList complaints={filtered} onDeleted={load} />
      </section>
    </>
  );
}
