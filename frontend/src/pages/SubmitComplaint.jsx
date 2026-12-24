import ComplaintForm from "../components/ComplaintForm.jsx";

export default function SubmitComplaint() {
  return (
    <section className="panel form-panel">
      <p className="eyebrow">NEW REPORT</p>
      <h1>Submit a complaint</h1>
      <p className="muted">
        Tell us what needs attention and where it is on campus.
      </p>
      <div className="divider" />
      <ComplaintForm />
    </section>
  );
}
