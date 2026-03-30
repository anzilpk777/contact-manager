import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../service/api";
import "../style/contact.css";

const AddContact = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "" });
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const handleSubmit = async () => {
    if (!form.name || !form.phone) return;
    setLoading(true);
    try {
      await API.post("/contacts", form);
      nav("/dashboard");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-wrapper">
      <div className="form-card">
        <div className="form-card-header">
          <button className="form-back-btn" onClick={() => nav("/dashboard")}>
            ← Back to Contacts
          </button>
          <div className="form-title-row">
            <div className="form-title-icon">➕</div>
            <div>
              <h2>Add Contact</h2>
              <p className="form-sub">Fill in the details below</p>
            </div>
          </div>
        </div>

        <div className="form-fields">
          <div className="form-field-wrap">
            <label>Full Name *</label>
            <div className="form-field-inner">
              <input
                placeholder="e.g. John Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <span className="f-icon">👤</span>
            </div>
          </div>

          <div className="form-field-wrap">
            <label>Phone Number *</label>
            <div className="form-field-inner">
              <input
                placeholder="e.g. +91 98765 43210"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
              <span className="f-icon">📞</span>
            </div>
          </div>

          <div className="form-field-wrap">
            <label>Email Address</label>
            <div className="form-field-inner">
              <input
                type="email"
                placeholder="e.g. john@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <span className="f-icon">✉️</span>
            </div>
          </div>

          <div className="form-field-wrap">
            <label>Address</label>
            <div className="form-field-inner">
              <input
                placeholder="e.g. 123 Main Street, City"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
              <span className="f-icon">📍</span>
            </div>
          </div>
        </div>

        <div className="form-btn-group">
          <button className="btn-submit" onClick={handleSubmit} disabled={loading}>
            {loading ? "Saving…" : "✓ Save Contact"}
          </button>
          <button className="btn-cancel" onClick={() => nav("/dashboard")}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddContact;
