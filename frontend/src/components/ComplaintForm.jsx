import { useState } from 'react';
import { createComplaint } from '../services/complaint.service.js';

const emptyForm = { studentName: '', rollNumber: '', email: '', category: 'Classroom', location: '', description: '' };
const categories = ['Classroom', 'Laboratory', 'Library', 'Washroom', 'Electricity', 'Internet', 'Other'];

export default function ComplaintForm() {
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');
    try {
      await createComplaint(form);
      setForm(emptyForm);
      setMessage('Complaint submitted. Its status is Pending.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="form-grid" onSubmit={submit}>
      <label>Student name<input name="studentName" value={form.studentName} onChange={change} required maxLength="100" /></label>
      <label>Roll number<input name="rollNumber" value={form.rollNumber} onChange={change} required maxLength="40" /></label>
      <label>Email<input name="email" type="email" value={form.email} onChange={change} required /></label>
      <label>Category<select name="category" value={form.category} onChange={change}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label className="full-width">Location<input name="location" value={form.location} onChange={change} placeholder="e.g. Block B, Room 204" required maxLength="120" /></label>
      <label className="full-width">Description<textarea name="description" value={form.description} onChange={change} rows="5" required minLength="8" maxLength="2000" /></label>
      {error && <p className="alert error full-width">{error}</p>}
      {message && <p className="alert success full-width">{message}</p>}
      <div className="full-width form-actions"><button className="button primary" disabled={saving}>{saving ? 'Submitting…' : 'Submit complaint'}</button><span className="muted small">New complaints are marked Pending.</span></div>
    </form>
  );
}
