"use client";
import { useState, FormEvent, ChangeEvent } from "react";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  file?: File | null;
}

interface WebhookFormProps {
  webhookUrl?: string;
}

export default function WebhookForm({
  webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || ""
}: WebhookFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
    file: null,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData((prev) => ({
      ...prev,
      file,
    }));
  };

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      setAlert({ type: "error", message: "Name is required" });
      return false;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setAlert({ type: "error", message: "Valid email is required" });
      return false;
    }
    if (!formData.subject.trim()) {
      setAlert({ type: "error", message: "Subject is required" });
      return false;
    }
    if (!formData.message.trim()) {
      setAlert({ type: "error", message: "Message is required" });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAlert(null);

    if (!validateForm()) return;

    if (!webhookUrl) {
      setAlert({
        type: "error",
        message: "Webhook URL is not configured. Please set NEXT_PUBLIC_N8N_WEBHOOK_URL",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Prepare form data for n8n webhook
      const payload = new FormData();
      payload.append("name", formData.name);
      payload.append("email", formData.email);
      payload.append("subject", formData.subject);
      payload.append("message", formData.message);

      if (formData.file) {
        payload.append("file", formData.file);
      }

      const response = await fetch(webhookUrl, {
        method: "POST",
        body: payload,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      setAlert({
        type: "success",
        message: "Form submitted successfully! We'll get back to you soon.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        file: null,
      });

      // Reset file input
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      if (fileInput) fileInput.value = "";

    } catch (error) {
      console.error("Webhook submission error:", error);
      setAlert({
        type: "error",
        message: "Failed to submit form. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-card">
      <h1 className="form-title">Get in Touch</h1>
      <p className="form-subtitle">
        Fill out the form below and we'll respond as soon as possible
      </p>

      {alert && (
        <div className={`alert alert-${alert.type}`} role="alert">
          {alert.message}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-input"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="John Doe"
            required
            aria-required="true"
            disabled={isLoading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="form-input"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="john@example.com"
            required
            aria-required="true"
            disabled={isLoading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="subject" className="form-label">
            Subject *
          </label>
          <select
            id="subject"
            name="subject"
            className="form-select"
            value={formData.subject}
            onChange={handleInputChange}
            required
            aria-required="true"
            disabled={isLoading}
          >
            <option value="">Select a subject</option>
            <option value="general">General Inquiry</option>
            <option value="support">Technical Support</option>
            <option value="feedback">Feedback</option>
            <option value="partnership">Partnership</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="message" className="form-label">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            className="form-textarea"
            value={formData.message}
            onChange={handleInputChange}
            placeholder="Tell us what you're thinking..."
            required
            aria-required="true"
            disabled={isLoading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="file" className="form-label">
            Attachment (Optional)
          </label>
          <input
            type="file"
            id="file"
            name="file"
            className="form-file-input"
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
            disabled={isLoading}
          />
          {formData.file && (
            <p style={{ color: "#fff", marginTop: "0.5rem", fontSize: "0.9rem" }}>
              Selected: {formData.file.name}
            </p>
          )}
        </div>

        <button
          type="submit"
          className={`btn ${isLoading ? "btn-loading" : ""}`}
          disabled={isLoading}
          aria-busy={isLoading}
        >
          {isLoading ? (
            <>
              <span className="spinner" aria-hidden="true"></span>
              Sending...
            </>
          ) : (
            "Send Message"
          )}
        </button>
      </form>
    </div>
  );
}
