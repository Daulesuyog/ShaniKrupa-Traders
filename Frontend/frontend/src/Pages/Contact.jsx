import React, { useContext, useState } from "react";
import { AppContext } from "../Context/App_Context.jsx";

function Contact() {
  const { createInquiry } = useContext(AppContext);

  const [formData, setFormData] = useState({
    customer_name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await createInquiry(
      formData.customer_name,
      formData.email,
      formData.phone,
      null,
      formData.message
    );

    if (result.success) {
      alert("Inquiry sent successfully! We will contact you soon.");
      setFormData({ customer_name: "", email: "", phone: "", message: "" });
    } else {
      alert(result.message || "Failed to send inquiry");
    }

    setLoading(false);
  };

  return (
    <div className="container py-5">
      <h1 className="text-center fw-bold mb-3">Contact Us</h1>
      <p className="text-center text-muted mb-5">
        Have questions? We'd love to hear from you!
      </p>

      <div className="row g-5">
        {/* CONTACT FORM */}
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h4 className="fw-bold mb-4">Send us a message</h4>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Name *</label>
                  <input
                    type="text"
                    name="customer_name"
                    value={formData.customer_name}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Message *</label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-control"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary w-100"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* CONTACT INFO */}
        <div className="col-md-6">
          <div className="card shadow-sm mb-4">
            <div className="card-body p-4">
              <h4 className="fw-bold mb-4">Contact Information</h4>

              <p>
                <strong>📍 Address</strong><br />
               📍 ShaniKrupa Traders, Sonai, Newasa(414603), Ahilyanagar, <br />
                Maharashtra – 414603
              </p>

              <p>
                <strong>📞 Phone</strong><br />
                +91 +91 98765 43210
              </p>

              <p>
                <strong>📧 Email</strong><br />
               info@shanekrupatradersgmail.com
              </p>

              <p>
                <strong>🕒 Working Hours</strong><br />
                Mon – Sat: 9:00 AM – 7:00 PM<br />
                Sunday: Closed
              </p>
            </div>
          </div>
          </div>
        </div>
      </div>
  );
}

export default Contact;
