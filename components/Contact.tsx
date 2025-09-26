"use client"
import React, { useState } from "react";

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ [k: string]: string }>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const validate = () => {
    const e: { [k: string]: string } = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
    if (form.message.trim().length < 10) e.message = "Message must be at least 10 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    // fake send
    await new Promise((r) => setTimeout(r, 800));
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <section id="contact" className="w-full bg-black text-white relative z-20">
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left: form */}
        <div>
          <span className="text-sm uppercase bg-yellow-400 text-black inline-block px-3 py-1 rounded-full font-semibold">Contact</span>
          <h2 className="text-3xl md:text-4xl font-extrabold mt-4">Get in touch</h2>
          <p className="text-gray-300 mt-2 max-w-xl">Questions, bookings or collaborations — send us a message and we&apos;ll get back within 24 hours.</p>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 mt-8">
            <div>
              <label className="text-sm text-gray-300">Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full mt-2 px-4 py-3 rounded-md bg-gray-900 border border-gray-800 text-white"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && <div id="name-error" className="text-xs text-red-400 mt-1">{errors.name}</div>}
            </div>

            <div>
              <label className="text-sm text-gray-300">Email</label>
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full mt-2 px-4 py-3 rounded-md bg-gray-900 border border-gray-800 text-white"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && <div id="email-error" className="text-xs text-red-400 mt-1">{errors.email}</div>}
            </div>

            <div>
              <label className="text-sm text-gray-300">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full mt-2 px-4 py-3 rounded-md bg-gray-900 border border-gray-800 text-white min-h-[120px] resize-none"
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && <div id="message-error" className="text-xs text-red-400 mt-1">{errors.message}</div>}
            </div>

            <div className="flex items-center gap-4">
              <button
                type="submit"
                className="bg-yellow-400 text-black px-6 py-3 rounded-md font-semibold disabled:opacity-60"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              {status === "sent" && <div className="text-green-400">Message sent — thanks!</div>}
            </div>
          </form>
        </div>

        {/* Right: contact details / CTA */}
        <aside className="space-y-6">
          <div className="bg-gray-900 p-6 rounded-xl">
            <h4 className="font-semibold text-lg">Visit us</h4>
            <p className="text-gray-300 mt-2">123 Cocktail Lane<br/>City, Country</p>
            <p className="text-gray-300 mt-4">Opening hours: <span className="font-medium">Mon–Sun 12:00–23:00</span></p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl">
            <h4 className="font-semibold text-lg">Bookings</h4>
            <p className="text-gray-300 mt-2">For large groups or events, email us at <a href="mailto:events@example.com" className="text-yellow-300">events@example.com</a></p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl">
            <h4 className="font-semibold text-lg">Follow</h4>
            <div className="flex gap-3 mt-3">
              <a className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center">FB</a>
              <a className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center">IG</a>
              <a className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center">TW</a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Contact;
