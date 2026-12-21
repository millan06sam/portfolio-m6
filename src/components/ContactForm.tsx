"use client";

import { useState } from "react";

type Field = "name" | "email" | "message";
type FieldErrors = Partial<Record<Field, string[]>>;
type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "mt-1 w-full border-2 border-paper bg-paper px-3 py-2 text-blueprint focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker-light aria-invalid:border-marker-light dark:border-blueprint dark:focus-visible:ring-marker dark:aria-invalid:border-marker";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus("sending");
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await response.json();

      if (response.status === 201) {
        form.reset();
        setStatus("sent");
        return;
      }

      setErrors(body.fields ?? {});
      setErrorMessage(body.error ?? "Something went wrong.");
      setStatus("error");
    } catch {
      setErrorMessage("Could not reach the server. Try again later.");
      setStatus("error");
    }
  }

  function fieldError(field: Field) {
    const message = errors[field]?.[0];
    if (!message) return null;
    return (
      <p id={`${field}-error`} className="mt-1 text-sm text-marker-light dark:text-marker">
        {message}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex w-full flex-col gap-4 md:max-w-md">
      <label className="font-display text-sm">
        Name
        <input
          name="name"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={inputClass}
        />
        {fieldError("name")}
      </label>

      <label className="font-display text-sm">
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={inputClass}
        />
        {fieldError("email")}
      </label>

      <label className="font-display text-sm">
        Message
        <textarea
          name="message"
          rows={4}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={inputClass}
        />
        {fieldError("message")}
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="self-start cursor-pointer border-2 border-paper px-6 py-3 font-display motion-safe:transition hover:shadow-press motion-safe:hover:-translate-1 active:shadow-none motion-safe:active:translate-0 hover:bg-paper hover:text-blueprint focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-marker-light disabled:cursor-wait disabled:opacity-60 dark:border-blueprint dark:hover:bg-blueprint dark:hover:text-paper dark:shadow-marker dark:focus-visible:ring-marker"
      >
        {status === "sending" ? "Sending…" : "Send message →"}
      </button>

      <p role="status" className="min-h-6 font-display text-sm">
        {status === "sent" && "Message sent. Thank you!"}
        {status === "error" && errorMessage}
      </p>
    </form>
  );
}