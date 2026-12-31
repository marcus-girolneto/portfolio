"use client";
import { useActionState } from "react";
import { submitInquiry, type ContactState } from "@/app/actions/contact";
import { projectTypes } from "@/lib/site";
import { localizeTree } from "@/lib/i18n";
import { useLanguage } from "./language-provider";
const initial: ContactState = { status: "idle", invalid: [], values: {} };
const errors: Record<string, string> = {
  name: "Enter your name.",
  email: "Enter a valid email address.",
  type: "Choose what this is about.",
  message: "Describe the role or project in at least 20 characters.",
};
export function ContactForm() {
  const language = useLanguage();
  const [state, action, pending] = useActionState(submitInquiry, initial);
  const field = (name: string) => ({
    id: `contact-${name}`,
    name,
    required: true,
    defaultValue: state.values[name],
    "aria-invalid": state.invalid.includes(name) || undefined,
    "aria-describedby": state.invalid.includes(name)
      ? `contact-${name}-error`
      : undefined,
  });
  const error = (name: string) =>
    state.invalid.includes(name) && (
      <span className="field-error" id={`contact-${name}-error`}>
        {errors[name]}
      </span>
    );
  if (state.status === "sent")
    return localizeTree(
      <div className="contact-form contact-sent" role="status">
        <h3>Message sent</h3>
        <p>Thank you. I’ll reply to the email address you gave.</p>
      </div>,
      language,
    );
  return localizeTree(
    <form action={action} className="contact-form">
      <div className="field">
        <label htmlFor="contact-name">Your name</label>
        <input {...field("name")} autoComplete="name" maxLength={100} />
        {error("name")}
      </div>
      <div className="field">
        <label htmlFor="contact-email">Your email</label>
        <input
          {...field("email")}
          type="email"
          autoComplete="email"
          maxLength={254}
        />
        {error("email")}
      </div>
      <div className="field field-wide">
        <label htmlFor="contact-type">What is this about?</label>
        <select {...field("type")} key={state.values.type}>
          {projectTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {error("type")}
      </div>
      <div className="field field-wide">
        <label htmlFor="contact-message">About the role or project</label>
        <textarea
          {...field("message")}
          rows={6}
          minLength={20}
          maxLength={5000}
        />
        {error("message")}
      </div>
      <div className="field-trap" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="field-wide contact-submit">
        <button className="button button-primary" disabled={pending}>
          {pending ? "Sending…" : "Send message"}
        </button>
        <p role="alert">
          {state.status === "failed"
            ? "Your message was not sent. Please use the email address on this page instead."
            : state.status === "invalid"
              ? "Please check the highlighted fields."
              : ""}
        </p>
      </div>
    </form>,
    language,
  );
}
