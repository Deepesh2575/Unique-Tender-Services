"use client";

import { useState } from "react";

export default function ConsultationForm() {
  const [status, setStatus] = useState(
    "Your details will be shared with Unique Tender Services via WhatsApp.",
  );

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "").trim();

    if (!name || !phone || !service) {
      setStatus("Please complete all fields before continuing.");
      return;
    }

    const message = [
      "Hello Unique Tender Services, I'd like to request a consultation.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
    ].join("\n");
    const whatsappUrl = `https://wa.me/917898341428?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setStatus("Your WhatsApp message is ready. Send it to complete your enquiry.");
  }

  return (
    <form
      className="contact-form reveal-on-scroll"
      onSubmit={handleSubmit}
      noValidate={false}
    >
      <div className="form-topline">
        <span>YOUR FIRST STEP</span>
        <span aria-hidden="true">✳</span>
      </div>
      <h3>Request a consultation</h3>
      <p>Share a few details to start the conversation.</p>

      <label htmlFor="full-name">Your name</label>
      <input
        id="full-name"
        name="name"
        type="text"
        autoComplete="name"
        placeholder="e.g. Priya Sharma"
        required
      />

      <label htmlFor="phone">Phone number</label>
      <input
        id="phone"
        name="phone"
        type="tel"
        autoComplete="tel"
        placeholder="+91"
        required
      />

      <label htmlFor="service">What do you need help with?</label>
      <select id="service" name="service" defaultValue="" required>
        <option value="" disabled>
          Select a service
        </option>
        <option>Gem Portal Registration</option>
        <option>Tender Information</option>
        <option>Tender Bidding and Result</option>
        <option>Catalogue Management</option>
        <option>Vendor Assessment / OEM Panel Creation</option>
        <option>Gem Brand Approval</option>
        <option>Web Development Services</option>
        <option>ISO, UDYAM or Trademark Certificate</option>
        <option>Startup, DSC, CE or EN Certificate</option>
        <option>Not sure yet</option>
      </select>

      <button className="button button-blue form-submit" type="submit">
        Continue on WhatsApp <span aria-hidden="true">↗</span>
      </button>
      <p className="form-privacy" aria-live="polite">
        {status}
      </p>
    </form>
  );
}
