import React, { useState } from "react";
import { sendMessage } from "../utils/contactApi";
import { isValidEmail } from "../utils/validator";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(form.email)) {
      setStatus("❌ Invalid email!");
      return;
    }
    const res = await sendMessage(form);
    setStatus(`✅ ${res.message}`);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-300 via-cyan-50 to-white">
      <div className="w-full max-w-md bg-white/20 backdrop-blur-md rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-blue-500 text-center mb-6">
          Contact Us
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white/90"
          />
          <input
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white/90"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows={4}
            value={form.message}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white/90"
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-300 to-cyan-50 text-blue-500 font-semibold py-3 rounded-lg shadow-lg hover:scale-[1.02] transition-transform"
          >
             Send Message
          </button>
        </form>
        {status && (
          <p
            data-testid="status"
            className="mt-4 text-center font-medium text-blue-500"
          >
            {status}
          </p>
        )}
      </div>
    </div>
  );
}
