import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../service/api";
import "../style/contact.css";

const Dashboard = () => {
  const [contacts, setContacts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const nav = useNavigate();

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    const res = await API.get("/contacts");
    setContacts(res.data);
  };

  const deleteContact = async (id) => {
    await API.delete(`/contacts/${id}`);
    setContacts((prev) => prev.filter((c) => c._id !== id));
    if (selected?._id === id) setSelected(null);
  };

  const getInitial = (name) => name?.charAt(0).toUpperCase() || "?";

  const filtered = contacts.filter((c) =>
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.phone?.includes(search)
  );

  return (
    <div className="dashboard">
      <header className="dash-header">
        <div className="dash-logo">
          <div className="dash-logo-icon">📒</div>
          <span>Contact Manager</span>
        </div>

        <div className="dash-header-right">
          <span className="contact-count">
            {contacts.length} contact{contacts.length !== 1 ? "s" : ""}
          </span>
          <button className="btn-add" onClick={() => nav("/add")}>
            <span>+</span> Add Contact
          </button>
        </div>
      </header>

      <div className="dash-body">
        <aside className="contacts-panel">
          <div className="panel-search">
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input
                placeholder="Search by name or phone…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="contact-list">
            {filtered.length === 0 ? (
              <div className="empty-list">
                <div style={{ fontSize: 32, marginBottom: 8 }}>🔍</div>
                <p>No contacts found</p>
              </div>
            ) : (
              filtered.map((c) => (
                <div
                  key={c._id}
                  className={`contact-item ${selected?._id === c._id ? "active" : ""}`}
                  onClick={() => setSelected(c)}
                >
                  <div className="contact-avatar">{getInitial(c.name)}</div>

                  <div className="contact-info">
                    <h4>{c.name}</h4>
                    <p>{c.phone}</p>
                  </div>

                  <div
                    className="contact-actions"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      className="icon-btn"
                      title="Edit"
                      onClick={() => nav("/edit", { state: c })}
                    >
                      ✏️
                    </button>
                    <button
                      className="icon-btn danger"
                      title="Delete"
                      onClick={() => deleteContact(c._id)}
                    >
                      🗑
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </aside>

        <main className="detail-panel">
          {!selected ? (
            <div className="detail-empty">
              <div className="detail-empty-icon">👈</div>
              <h3>Select a contact</h3>
              <p>Click any contact on the left to view details</p>
            </div>
          ) : (
            <div className="detail-card">
              <div className="detail-card-header">
                <div className="detail-avatar">{getInitial(selected.name)}</div>
                <div>
                  <div className="detail-name">{selected.name}</div>
                  <span className="detail-badge">Contact</span>
                </div>
              </div>

              <div className="detail-fields">
                <div className="detail-field">
                  <div className="detail-field-icon">📞</div>
                  <div className="detail-field-body">
                    <div className="detail-field-label">Phone</div>
                    <div className="detail-field-value">{selected.phone || "—"}</div>
                  </div>
                </div>

                <div className="detail-field">
                  <div className="detail-field-icon">✉️</div>
                  <div className="detail-field-body">
                    <div className="detail-field-label">Email</div>
                    <div className="detail-field-value">{selected.email || "—"}</div>
                  </div>
                </div>

                <div className="detail-field">
                  <div className="detail-field-icon">📍</div>
                  <div className="detail-field-body">
                    <div className="detail-field-label">Address</div>
                    <div className="detail-field-value">{selected.address || "—"}</div>
                  </div>
                </div>

                <div className="detail-field">
                  <div className="detail-field-icon">🕐</div>
                  <div className="detail-field-body">
                    <div className="detail-field-label">Added</div>
                    <div className="detail-field-value">
                      {new Date(selected.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              <div className="detail-actions">
                <button
                  className="btn-edit"
                  onClick={() => nav("/edit", { state: selected })}
                >
                  ✏️ Edit Contact
                </button>
                <button
                  className="btn-delete"
                  onClick={() => deleteContact(selected._id)}
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
