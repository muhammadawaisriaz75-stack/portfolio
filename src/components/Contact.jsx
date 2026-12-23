import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy, FiLoader, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { portfolio } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";
import SectionTitle from "./SectionTitle.jsx";

const initialForm = { name: "", email: "", topic: "", message: "" };
const topics = ["Website", "Web app", "Mobile app", "AI or automation", "Job opportunity"];

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = "Enter a valid email address.";
  if (form.message.trim().length < 10) errors.message = "Your message must be at least 10 characters.";
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ kind: "", message: "" });
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const lastSubmissionAt = useRef(0);
  const successRef = useRef(null);

  useEffect(() => {
    // The form unmounts on success, so move focus to the confirmation.
    if (status.kind === "success") successRef.current?.focus();
  }, [status.kind]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard access can be blocked; the address stays visible and selectable.
    }
  }

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    if (status.kind) setStatus({ kind: "", message: "" });
  }

  function checkEmail(event) {
    // Skip when the visitor is already pressing Send: submitting validates every field.
    if (!form.email.trim() || event.relatedTarget?.type === "submit") return;
    setErrors((current) => ({ ...current, email: validate(form).email ?? "" }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const honeypotValue = new FormData(event.currentTarget).get("contact_check");
    if (typeof honeypotValue === "string" && honeypotValue.trim()) {
      setStatus({ kind: "error", message: "Submission blocked by the spam check. Please leave the hidden field empty." });
      return;
    }

    const nextErrors = validate(form);
    setErrors(nextErrors);
    setStatus({ kind: "", message: "" });
    if (Object.keys(nextErrors).length) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
    if (!endpoint?.trim()) {
      console.error("VITE_FORMSPREE_ENDPOINT is not set.");
      setStatus({ kind: "error", message: `The form isn't available right now. Please email me at ${portfolio.email}.` });
      return;
    }

    const cooldownRemaining = 30_000 - (Date.now() - lastSubmissionAt.current);
    if (cooldownRemaining > 0) {
      setStatus({
        kind: "error",
        message: `Please wait ${Math.ceil(cooldownRemaining / 1000)} seconds before sending another message.`,
      });
      return;
    }

    lastSubmissionAt.current = Date.now();
    setSending(true);

    try {
      const response = await fetch(endpoint.trim(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          ...(form.topic && { topic: form.topic }),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        let responseData;
        try {
          responseData = await response.json();
        } catch (parseError) {
          const parseMessage = parseError instanceof Error ? ` ${parseError.message}` : "";
          throw new Error(`Formspree returned an unreadable error response (HTTP ${response.status}).${parseMessage}`);
        }

        const errorMessages = [
          typeof responseData?.error === "string" ? responseData.error : "",
          ...(Array.isArray(responseData?.errors)
            ? responseData.errors.map((error) => typeof error?.message === "string" ? error.message : "")
            : []),
        ].filter(Boolean);
        throw new Error(errorMessages.join(" ") || `Formspree request failed (HTTP ${response.status}).`);
      }

      setForm(initialForm);
      setErrors({});
      setStatus({ kind: "success", message: "" });
    } catch (error) {
      lastSubmissionAt.current = 0; // A failed message can be retried right away.
      const errorMessage = error instanceof Error ? error.message : "An unexpected network error occurred.";
      setStatus({ kind: "error", message: `Sorry, your message couldn't be sent: ${errorMessage}` });
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="section section-contact" id="contact">
      <div className="content-width">
        <SectionTitle title="Let’s work together" subtitle="Tell me about your project or idea, or email me directly." />
        <div className="contact-layout">
          <Reveal>
            <div className="contact-info">
            <a href={`mailto:${portfolio.email}`}><span><FiMail /></span><div><small>Email me</small>{portfolio.email}</div><FiArrowUpRight className="contact-link-arrow" /></a>
            <a href={`tel:${portfolio.phone.replaceAll("-", "")}`}><span><FiPhone /></span><div><small>Call me</small>{portfolio.phone}</div><FiArrowUpRight className="contact-link-arrow" /></a>
            <div className="contact-location"><span><FiMapPin /></span><div><small>Based in</small>{portfolio.location}</div></div>
            </div>
            <button className="button button-outline copy-email" type="button" onClick={copyEmail}>
              {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
              <span aria-live="polite">{copied ? "Email copied" : "Copy email address"}</span>
            </button>
          </Reveal>
          <Reveal className="contact-form-card">
            {status.kind === "success" ? (
              <div className="form-success">
                <span className="form-success-icon"><FiCheck aria-hidden="true" /></span>
                <h3 ref={successRef} tabIndex="-1">Message sent</h3>
                <p>Thanks for writing. I&apos;ll reply to you by email soon.</p>
                <button className="button button-outline" type="button" onClick={() => setStatus({ kind: "", message: "" })}>
                  Send another message
                </button>
              </div>
            ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="contact-honeypot" aria-hidden="true">
                <label htmlFor="contact-check">Leave this field empty</label>
                <input id="contact-check" name="contact_check" type="text" tabIndex="-1" autoComplete="off" />
              </div>
              <div className="form-pair">
                <div className="form-field">
                  <label htmlFor="name">Your name</label>
                  <input id="name" name="name" type="text" autoComplete="name" placeholder="Jane Smith" value={form.name} onChange={updateField} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />
                  {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email address</label>
                  <input id="email" name="email" type="email" autoComplete="email" placeholder="jane@example.com" value={form.email} onChange={updateField} onBlur={checkEmail} required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
                  {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
                </div>
              </div>
              <fieldset className="topic-field">
                <legend>What do you need? <small>Optional</small></legend>
                <div className="topic-options">
                  {topics.map((topic) => (
                    <label key={topic}>
                      <input type="radio" name="topic" value={topic} checked={form.topic === topic} onChange={updateField} />
                      <span>{topic}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="form-field">
                <label htmlFor="message">Your message</label>
                <textarea id="message" name="message" rows="5" placeholder="What are you building, and when do you need it?" value={form.message} onChange={updateField} required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} />
                {errors.message && <span className="field-error" id="message-error">{errors.message}</span>}
              </div>
              <button className="button button-primary submit-button" type="submit" disabled={sending}>
                {sending ? <><FiLoader className="submit-spinner" aria-hidden="true" /> Sending...</> : <>Send message <FiArrowUpRight aria-hidden="true" /></>}
              </button>
              {status.message && (
                <p className={`form-status status-${status.kind}`} role="alert">{status.message}</p>
              )}
            </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
