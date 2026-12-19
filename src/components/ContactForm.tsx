"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { AlertCircle, Send, Check, Paperclip } from "lucide-react";
import { SERVICES_DATA } from "@/config/services";
import { MagneticButton } from "@/components/MagneticButton";

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
  attachment?: string;
}

const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024; // 10 MB

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(
    SERVICES_DATA[0]?.title ?? "Custom Software Development"
  );
  const [budget, setBudget] = useState("To be discussed");
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [website, setWebsite] = useState(""); // Honeypot

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const shouldReduceMotion = useReducedMotion();

  function validateValues(
    nameVal = fullName,
    emailVal = email,
    phoneVal = phone,
    msgVal = message,
    fileVal = attachment
  ): FormErrors {
    const nextErrors: FormErrors = {};
    if (nameVal.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal.trim())) {
      nextErrors.email = "Please enter a valid business email.";
    }
    if (phoneVal.trim().length > 0 && phoneVal.trim().length < 7) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (msgVal.trim().length < 15) {
      nextErrors.message =
        "Please describe your project (at least 15 characters).";
    }
    if (fileVal && fileVal.size > MAX_ATTACHMENT_BYTES) {
      nextErrors.attachment = "Attachment must be 10 MB or less.";
    }
    return nextErrors;
  }

  function handleBlur(field: string) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateValues());
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitStatus(null);
    setTouched({ fullName: true, email: true, phone: true, message: true });

    const validationErrors = validateValues();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("fullName", fullName.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      formData.append("company", company.trim());
      formData.append("service", service);
      formData.append("budget", budget);
      formData.append("message", message.trim());
      formData.append("website", website);
      if (attachment) {
        formData.append("attachment", attachment);
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        setSubmitStatus({
          type: "error",
          text:
            data.message ||
            "Unable to submit your enquiry right now. Please try again later.",
        });
        return;
      }

      setSubmitStatus({
        type: "success",
        text:
          data.message ||
          "Thank you. Your enquiry has been received and our team will respond during working hours.",
      });
      setFullName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setMessage("");
      setAttachment(null);
      setTouched({});
      setErrors({});
    } catch {
      setSubmitStatus({
        type: "error",
        text: "A network error occurred while submitting your enquiry.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const isNameValid = fullName.trim().length >= 2;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isMessageValid = message.trim().length >= 15;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xs"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <div className="relative">
            <input
              id="contact-fullName"
              type="text"
              required
              placeholder=" "
              value={fullName}
              onChange={(e) => {
                const v = e.target.value;
                setFullName(v);
                if (touched.fullName) {
                  setErrors(validateValues(v, email, phone, message));
                }
              }}
              onBlur={() => handleBlur("fullName")}
              className="peer w-full rounded-lg border border-neutral-300 bg-white px-3.5 pt-5 pb-2 pr-9 text-sm text-[#151515] focus:border-[#E30613] focus:outline-none transition-colors"
            />
            <label
              htmlFor="contact-fullName"
              className="pointer-events-none absolute left-3.5 top-2 text-[11px] font-medium text-[#626262] transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-[#E30613]"
            >
              Full Name *
            </label>
            {isNameValid && (
              <Check className="absolute right-3 top-3.5 h-4 w-4 text-emerald-600" aria-hidden="true" />
            )}
          </div>
          {touched.fullName && errors.fullName && (
            <p className="mt-1 text-xs text-[#E30613]">{errors.fullName}</p>
          )}
        </div>

        <div>
          <div className="relative">
            <input
              id="contact-email"
              type="email"
              required
              placeholder=" "
              value={email}
              onChange={(e) => {
                const v = e.target.value;
                setEmail(v);
                if (touched.email) {
                  setErrors(validateValues(fullName, v, phone, message));
                }
              }}
              onBlur={() => handleBlur("email")}
              className="peer w-full rounded-lg border border-neutral-300 bg-white px-3.5 pt-5 pb-2 pr-9 text-sm text-[#151515] focus:border-[#E30613] focus:outline-none transition-colors"
            />
            <label
              htmlFor="contact-email"
              className="pointer-events-none absolute left-3.5 top-2 text-[11px] font-medium text-[#626262] transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-[#E30613]"
            >
              Business Email *
            </label>
            {isEmailValid && (
              <Check className="absolute right-3 top-3.5 h-4 w-4 text-emerald-600" aria-hidden="true" />
            )}
          </div>
          {touched.email && errors.email && (
            <p className="mt-1 text-xs text-[#E30613]">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <div className="relative">
            <input
              id="contact-phone"
              type="tel"
              placeholder=" "
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onBlur={() => handleBlur("phone")}
              className="peer w-full rounded-lg border border-neutral-300 bg-white px-3.5 pt-5 pb-2 text-sm text-[#151515] focus:border-[#E30613] focus:outline-none transition-colors"
            />
            <label
              htmlFor="contact-phone"
              className="pointer-events-none absolute left-3.5 top-2 text-[11px] font-medium text-[#626262] transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-[#E30613]"
            >
              Phone Number
            </label>
          </div>
          {touched.phone && errors.phone && (
            <p className="mt-1 text-xs text-[#E30613]">{errors.phone}</p>
          )}
        </div>

        <div className="relative">
          <input
            id="contact-company"
            type="text"
            placeholder=" "
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="peer w-full rounded-lg border border-neutral-300 bg-white px-3.5 pt-5 pb-2 text-sm text-[#151515] focus:border-[#E30613] focus:outline-none transition-colors"
          />
          <label
            htmlFor="contact-company"
            className="pointer-events-none absolute left-3.5 top-2 text-[11px] font-medium text-[#626262] transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-[#E30613]"
          >
            Company Name
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="relative">
          <label
            htmlFor="contact-service"
            className="pointer-events-none absolute left-3.5 top-2 text-[11px] font-medium text-[#626262]"
          >
            Service Required
          </label>
          <select
            id="contact-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 pt-5 pb-2 text-sm text-[#151515] focus:border-[#E30613] focus:outline-none"
          >
            {SERVICES_DATA.map((item) => (
              <option key={item.slug} value={item.title}>
                {item.title}
              </option>
            ))}
            <option value="General Enquiry">General Enquiry</option>
          </select>
        </div>

        <div className="relative">
          <label
            htmlFor="contact-budget"
            className="pointer-events-none absolute left-3.5 top-2 text-[11px] font-medium text-[#626262]"
          >
            Estimated Budget
          </label>
          <select
            id="contact-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 pt-5 pb-2 text-sm text-[#151515] focus:border-[#E30613] focus:outline-none"
          >
            <option value="To be discussed">To be discussed</option>
            <option value="Under ₹2,00,000 / $2,500">Under ₹2,00,000 / $2,500</option>
            <option value="₹2,00,000 – ₹5,00,000 / $2,500 – $6,000">
              ₹2,00,000 – ₹5,00,000 / $2,500 – $6,000
            </option>
            <option value="₹5,00,000 – ₹15,00,000 / $6,000 – $18,000">
              ₹5,00,000 – ₹15,00,000 / $6,000 – $18,000
            </option>
            <option value="₹15,00,000+ / $18,000+">₹15,00,000+ / $18,000+</option>
          </select>
        </div>
      </div>

      <div>
        <div className="relative">
          <textarea
            id="contact-message"
            rows={4}
            required
            placeholder=" "
            value={message}
            onChange={(e) => {
              const v = e.target.value;
              setMessage(v);
              if (touched.message) {
                setErrors(validateValues(fullName, email, phone, v));
              }
            }}
            onBlur={() => handleBlur("message")}
            className="peer w-full rounded-lg border border-neutral-300 bg-white px-3.5 pt-6 pb-2 text-sm text-[#151515] focus:border-[#E30613] focus:outline-none transition-colors"
          />
          <label
            htmlFor="contact-message"
            className="pointer-events-none absolute left-3.5 top-2 text-[11px] font-medium text-[#626262] transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-[#E30613]"
          >
            Project Description *
          </label>
          {isMessageValid && (
            <Check className="absolute right-3 top-3.5 h-4 w-4 text-emerald-600" aria-hidden="true" />
          )}
        </div>
        {touched.message && errors.message && (
          <p className="mt-1 text-xs text-[#E30613]">{errors.message}</p>
        )}
      </div>

      {/* Optional Attachment */}
      <div>
        <label
          htmlFor="contact-attachment"
          className="flex items-center justify-between gap-3 rounded-lg border border-dashed border-neutral-300 bg-[#F7F8FA] px-4 py-3 cursor-pointer hover:border-[#E30613] transition-colors"
        >
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#626262]">
            <Paperclip className="h-4 w-4 text-[#E30613] shrink-0" aria-hidden="true" />
            <span>
              {attachment
                ? `${attachment.name} (${(attachment.size / 1024).toFixed(0)} KB)`
                : "Attach RFP, brief, or specification (Optional, max 10 MB)"}
            </span>
          </div>
          <span className="text-xs font-semibold text-[#E30613] shrink-0">
            {attachment ? "Change" : "Attach File"}
          </span>
          <input
            id="contact-attachment"
            type="file"
            accept=".pdf,.doc,.docx,.txt,.png,.jpg"
            className="sr-only"
            onChange={(e) => setAttachment(e.target.files?.[0] ?? null)}
          />
        </label>
        {errors.attachment && (
          <p className="mt-1 text-xs text-[#E30613]">{errors.attachment}</p>
        )}
      </div>

      <AnimatePresence mode="wait">
        {submitStatus && (
          <motion.div
            key={submitStatus.type}
            role="status"
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 6 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={`flex items-start gap-3 rounded-lg border p-4 text-sm ${
              submitStatus.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-red-200 bg-[#FFF1F2] text-[#A8000C]"
            }`}
          >
            {submitStatus.type === "success" ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                className="shrink-0 text-emerald-700 mt-0.5"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                <motion.path
                  d="M8 12.5L10.8 15.3L16.5 9.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={shouldReduceMotion ? undefined : { pathLength: 0 }}
                  animate={shouldReduceMotion ? undefined : { pathLength: 1 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                />
              </svg>
            ) : (
              <AlertCircle className="h-5 w-5 shrink-0 text-[#E30613]" aria-hidden="true" />
            )}
            <p>{submitStatus.text}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <MagneticButton>
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#E30613] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#A8000C] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <Send
            className={`h-4 w-4 transition-transform duration-200 ${
              submitting
                ? "animate-pulse"
                : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            }`}
            aria-hidden="true"
          />
          <span>{submitting ? "Submitting Enquiry..." : "Submit Enquiry"}</span>
        </button>
      </MagneticButton>
    </form>
  );
}
