import { Link } from "react-router-dom";
import { deleteComplaint } from "../services/complaint.service.js";
import StatusBadge from "./StatusBadge.jsx";

export default function ComplaintList({ complaints, onDeleted }) {
  async function remove(id) {
    if (!window.confirm("Delete this complaint?")) return;
    try {
      await deleteComplaint(id);
      onDeleted();
    } catch (err) {
      window.alert(err.message);
    }
  }

  if (!complaints.length)
    return (
      <div className="empty-state">No complaints match these filters.</div>
    );

  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Complaint</th>
            <th>Student</th>
            <th>Category</th>
            <th>Location</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((item) => (
            <tr key={item._id}>
              <td>
                <strong>{item.rollNumber}</strong>
                <small>{new Date(item.createdAt).toLocaleDateString()}</small>
              </td>
              <td>{item.studentName}</td>
              <td>{item.category}</td>
              <td>{item.location}</td>
              <td>
                <StatusBadge status={item.status} />
              </td>
              <td>
                <div className="row-actions">
                  <Link className="text-link" to={`/complaints/${item._id}`}>
                    Details
                  </Link>
                  <button
                    className="link-button danger-text"
                    onClick={() => remove(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
