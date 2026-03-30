import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../service/api";
import "../style/contact.css";

const EditContact = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (location.state) {
      setForm(location.state);
    } else {
      navigate("/dashboard");
    }
  }, []);

  const handleChange = (e) => {
    const fieldName = e.target.name;
    const value = e.target.value;

    setForm((prev) => {
      return {
        ...prev,
        [fieldName]: value,
      };
    });
  };

  const handleUpdate = async () => {
    setLoading(true);
    await API.put("/contacts/" + form._id, form);
    navigate("/dashboard");
    console.log("Error updating:", error);
    setLoading(false);
  };

  return (
    <div className="form-wrapper">
      <div className="form-card">
        <div className="form-card-header">
          <button
            className="form-back-btn"
            onClick={() => navigate("/dashboard")}
          >
            ← Back to Contacts
          </button>

          <div className="form-title-row">
            <div className="form-title-icon">✏️</div>
            <div>
              <h2>Edit Contact</h2>
              <p className="form-sub">Update the contact details</p>
            </div>
          </div>
        </div>

        <div className="form-fields">
          <div className="form-field-wrap">
            <label>Full Name *</label>
            <div className="form-field-inner">
              <input
                name="name"
                placeholder="e.g. John Doe"
                value={form.name}
                onChange={handleChange}
              />
              <span className="f-icon">👤</span>
            </div>
          </div>

          <div className="form-field-wrap">
            <label>Phone Number *</label>
            <div className="form-field-inner">
              <input
                name="phone"
                placeholder="e.g. +91 98765 43210"
                value={form.phone}
                onChange={handleChange}
              />
              <span className="f-icon">📞</span>
            </div>
          </div>

          <div className="form-field-wrap">
            <label>Email Address</label>
            <div className="form-field-inner">
              <input
                name="email"
                type="email"
                placeholder="e.g. john@example.com"
                value={form.email}
                onChange={handleChange}
              />
              <span className="f-icon">✉️</span>
            </div>
          </div>

          <div className="form-field-wrap">
            <label>Address</label>
            <div className="form-field-inner">
              <input
                name="address"
                placeholder="e.g. 123 Main Street, City"
                value={form.address}
                onChange={handleChange}
              />
              <span className="f-icon">📍</span>
            </div>
          </div>
        </div>

        <div className="form-btn-group">
          <button
            className="btn-submit"
            onClick={handleUpdate}
            disabled={loading}
          >
            {loading ? "Updating..." : "✓ Update Contact"}
          </button>

          <button
            className="btn-cancel"
            onClick={() => navigate("/dashboard")}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditContact;