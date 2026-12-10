"use client";

import { useEffect, useState, type FormEvent } from "react";
import { MAIN_SERVICES, SERVICE_CATEGORIES } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Button } from "@/components/common/Button";

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  website: string; // Honeypot field
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "unconfigured" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preselectedService = params.get("service");
    if (!preselectedService) return;
    const timer = window.setTimeout(() => {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    const digits = form.phone.replace(/\D/g, "");
    if (!form.phone.trim() || digits.length < 7) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }

    if (!form.service.trim()) {
      nextErrors.service = "Please select a service of interest.";
    }

    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message =
        "Please share a brief note about your brand or requirement (at least 10 characters).";
    }

    return nextErrors;
  }

  function buildBriefSummary(): string {
    return [
      `Hi BrandGator, I would like to discuss a project enquiry:`,
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.company.trim() ? `Company: ${form.company.trim()}` : null,
      `Service: ${form.service}`,
      `Message: ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "submitting") {
      return;
    }

    // Spam honeypot check
    if (form.website.trim() !== "") {
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!FORM_ENDPOINT) {
      setStatus("unconfigured");
      setStatusMessage(
        "Direct form submission endpoint (NEXT_PUBLIC_FORM_ENDPOINT) is not configured yet for this static build. Use the WhatsApp button below to send this validated enquiry directly to BrandGator."
      );
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          company: form.company.trim(),
          service: form.service,
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus("success");
      setStatusMessage(
        "Thank you! Your enquiry has been received. BrandGator will review your brief and follow up shortly."
      );
      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: "",
        website: "",
      });
    } catch {
      setStatus("error");
      setStatusMessage(
        "We could not submit the form right now. Please try again or send your brief directly on WhatsApp."
      );
    }
  }

  return (
    <div className="contact-form-panel">
      <h2 className="display">Start A Project Brief</h2>
      <p className="contact-form-intro">
        Share your requirements below. We will prepare a tailored proposal and
        schedule a follow-up conversation.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="honeypot-field" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="phone">Phone / WhatsApp *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && <span className="form-error">{errors.phone}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="company">Company / Brand Name</label>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
          </div>

          <div className="form-field full">
            <label htmlFor="service">Service of Interest *</label>
            <select
              id="service"
              name="service"
              required
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              aria-invalid={Boolean(errors.service)}
            >
              <option value="">Select a service...</option>
              {MAIN_SERVICES.map((service) => (
                <option key={service.slug} value={service.title}>
                  {service.title}
                </option>
              ))}
              {SERVICE_CATEGORIES.map((category) => (
                <option key={category.slug} value={category.title}>
                  {category.title}
                </option>
              ))}
              <option value="Full Brand Management">Full Brand Management</option>
            </select>
            {errors.service && (
              <span className="form-error">{errors.service}</span>
            )}
          </div>

          <div className="form-field full">
            <label htmlFor="message">Project Details *</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              placeholder="Tell us about your brand, goals, and timeline..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message && (
              <span className="form-error">{errors.message}</span>
            )}
          </div>
        </div>

        {status !== "idle" && statusMessage && (
          <div
            role="status"
            className={`form-banner ${
              status === "success"
                ? "form-banner--success"
                : status === "error"
                ? "form-banner--error"
                : ""
            }`}
          >
            {statusMessage}
          </div>
        )}

        <div className="form-actions">
          <Button
            type="submit"
            variant="primary"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Sending..." : "Submit Enquiry"}
          </Button>

          {status === "unconfigured" && (
            <Button
              href={buildWhatsAppUrl(buildBriefSummary())}
              external
              variant="whatsapp"
            >
              Send Brief via WhatsApp
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
