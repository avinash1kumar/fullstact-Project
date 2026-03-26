import React from "react";

export default function Contact() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>

      <form className="max-w-lg">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border mb-4 rounded"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border mb-4 rounded"
        />

        <textarea
          placeholder="Message"
          className="w-full p-3 border mb-4 rounded"
          rows="5"
        ></textarea>

        <button className="bg-blue-600 text-white px-6 py-3 rounded">
          Send Message
        </button>
      </form>
    </div>
  );
}
