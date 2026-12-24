export default function StatusBadge({ status }) {
  const className = (status || "Pending").toLowerCase().replaceAll(" ", "-");
  return (
    <span className={`status-badge status-${className}`}>
      {status || "Pending"}
    </span>
  );
}
