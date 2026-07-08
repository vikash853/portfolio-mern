import { useState } from "react";
import { sendContactMessage } from "../api";

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setStatus({ type: "", text: "" });

    try {
      await sendContactMessage(form);
      setStatus({ type: "ok", text: "$ message sent — I'll get back to you soon." });
      setForm(initialForm);
    } catch (err) {
      setStatus({
        type: "err",
        text: "$ error: could not send message. Please try again or email me directly.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <div className="section-head">
          <span className="section-tag">04</span>
          <h2 className="section-title">contact</h2>
        </div>

        <div className="contact-shell">
          <p className="contact-intro">
            Have a role, project, or question in mind? Send a message and
            it'll land straight in my inbox — I usually reply within a day
            or two.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">name</label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="email">email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="message">message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <button className="btn btn-primary" type="submit" disabled={sending}>
              {sending ? "sending…" : "send message →"}
            </button>
            <p className={`form-status ${status.type}`}>{status.text}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
