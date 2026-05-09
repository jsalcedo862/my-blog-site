import { FaInstagram, FaSoundcloud, FaYoutube } from "react-icons/fa";
import { useState } from "react";

export default function Footer() {
  const [modal, setModal] = useState(null); // null | "email" | "issue"
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null); // null | "loading" | "success" | "error"

  const openModal = (type) => {
    setModal(type);
    setForm({ name: "", email: "", message: "" });
    setStatus(null);
  };

  const closeModal = () => {
    setModal(null);
    setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/send-contact-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type: modal }),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer
      className="py-8 mt-12"
      style={{
        backgroundColor: "#FCFAFA",
        boxShadow: "0 -2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <div style={{ paddingLeft: "16px", paddingRight: "16px" }}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3
              className="text-2xl font-bold mb-2"
              style={{ color: "#1a1a2e" }}
            >
              3K Records
            </h3>
            <p className="text-sm" style={{ color: "#666666" }}>
              Electronic music vinyl records.
            </p>
          </div>

          {/* Contact Us */}
          <div className="footer-contact">
            <h4 className="font-semibold mb-4" style={{ color: "#1a1a2e" }}>
              Contact Us
            </h4>
            <ul className="text-sm space-y-3">
              <li>
                <button
                  onClick={() => openModal("issue")}
                  className="hover:opacity-60 transition"
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    color: "#1a1a2e",
                    fontSize: "14px",
                  }}
                >
                  Report an Issue
                </button>
              </li>
              <li>
                <button
                  onClick={() => openModal("email")}
                  className="hover:opacity-60 transition"
                  style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    color: "#1a1a2e",
                    fontSize: "14px",
                  }}
                >
                  Email
                </button>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="footer-connect">
            <h4 className="font-semibold mb-4" style={{ color: "#1a1a2e" }}>
              Connect
            </h4>
            <div
              className="flex gap-4 text-lg"
              style={{ color: "#1a1a2e", alignItems: "center" }}
            >
              <a
                href="https://www.instagram.com/3k.recordshop/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-60 transition"
                style={{ color: "#1a1a2e" }}
              >
                <FaInstagram />
              </a>
              <a
                href="https://on.soundcloud.com/7yAUOmSgqY14QZQgHI"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-60 transition"
                style={{ color: "#1a1a2e" }}
              >
                <FaSoundcloud />
              </a>
              <a
                href="https://www.youtube.com/@3k.recordshop"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-60 transition"
                style={{ color: "#1a1a2e" }}
              >
                <FaYoutube />
              </a>
              <a
                href="https://www.discogs.com/seller/3k.recordshop/profile"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-60 transition"
                style={{ color: "#1a1a2e" }}
              >
                💿
              </a>
            </div>
          </div>
        </div>

        <div
          className="border-t pt-6 text-center text-sm"
          style={{ borderColor: "#e0e0e0", color: "#666666" }}
        >
          <p>
            &copy; {new Date().getFullYear()} 3K Record Shop. All rights
            reserved.
          </p>
        </div>
      </div>
      {/* Contact / Issue Modal */}
      {modal && (
        <div
          onClick={closeModal}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#FCFAFA",
              borderRadius: "8px",
              padding: "32px",
              width: "100%",
              maxWidth: "460px",
              boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
            }}
          >
            <h2
              style={{
                color: "#1a1a2e",
                fontSize: "20px",
                fontWeight: "700",
                marginBottom: "20px",
              }}
            >
              {modal === "issue" ? "Report an Issue" : "Email Us"}
            </h2>

            {status === "success" ? (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <p
                  style={{
                    color: "#1a1a2e",
                    fontWeight: "600",
                    marginBottom: "8px",
                  }}
                >
                  Message sent!
                </p>
                <p
                  style={{
                    color: "#666",
                    fontSize: "14px",
                    marginBottom: "20px",
                  }}
                >
                  We&apos;ll get back to you as soon as possible.
                </p>
                <button
                  onClick={closeModal}
                  style={{
                    backgroundColor: "#1a1a2e",
                    color: "#FCFAFA",
                    border: "none",
                    borderRadius: "4px",
                    padding: "10px 24px",
                    cursor: "pointer",
                    fontSize: "14px",
                  }}
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "14px" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "13px",
                      fontWeight: "600",
                      color: "#1a1a2e",
                      marginBottom: "4px",
                    }}
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "8px 12px",
                      borderRadius: "4px",
                      border: "1px solid #ccc",
                      fontSize: "14px",
                      color: "#1a1a2e",
                      backgroundColor: "#f5f3f0",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div style={{ marginBottom: "14px" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "13px",
                      fontWeight: "600",
                      color: "#1a1a2e",
                      marginBottom: "4px",
                    }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    style={{
                      width: "100%",
                      padding: "8px 12px",
                      borderRadius: "4px",
                      border: "1px solid #ccc",
                      fontSize: "14px",
                      color: "#1a1a2e",
                      backgroundColor: "#f5f3f0",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "13px",
                      fontWeight: "600",
                      color: "#1a1a2e",
                      marginBottom: "4px",
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    style={{
                      width: "100%",
                      padding: "8px 12px",
                      borderRadius: "4px",
                      border: "1px solid #ccc",
                      fontSize: "14px",
                      color: "#1a1a2e",
                      backgroundColor: "#f5f3f0",
                      resize: "vertical",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                {status === "error" && (
                  <p
                    style={{
                      color: "#e05c5c",
                      fontSize: "13px",
                      marginBottom: "12px",
                    }}
                  >
                    Something went wrong. Please try again.
                  </p>
                )}

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    justifyContent: "flex-end",
                  }}
                >
                  <button
                    type="button"
                    onClick={closeModal}
                    style={{
                      backgroundColor: "transparent",
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                      padding: "9px 20px",
                      cursor: "pointer",
                      fontSize: "14px",
                      color: "#1a1a2e",
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    style={{
                      backgroundColor: "#1a1a2e",
                      color: "#FCFAFA",
                      border: "none",
                      borderRadius: "4px",
                      padding: "9px 20px",
                      cursor: status === "loading" ? "not-allowed" : "pointer",
                      fontSize: "14px",
                      opacity: status === "loading" ? 0.7 : 1,
                    }}
                  >
                    {status === "loading" ? "Sending..." : "Send"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
