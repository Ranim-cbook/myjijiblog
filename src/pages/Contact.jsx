import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="contact-page">
        <div className="success-box">
          <span className="success-icon">🎉</span>
          <h2>Message sent!</h2>
          <p>Thanks, {form.name}! I'll get back to you soon.</p>
          <button className="btn-rose" onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}>
            Send another
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="contact-page">
      <h2 className="contact-title">Contact Us</h2>

      {error && <p className="form-error">{error}</p>}

      <div className="form-group">
        <label>Full Name :</label>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name" className="form-input" />
      </div>
      <div className="form-group">
        <label>Email :</label>
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" className="form-input" />
      </div>
      <div className="form-group">
        <label>Message :</label>
        <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message..." rows={5} className="form-input" />
      </div>

      <button className="submit-btn" onClick={handleSubmit}>Submit</button>
    </main>
  );
}