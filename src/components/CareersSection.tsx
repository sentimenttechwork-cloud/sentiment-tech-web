"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Briefcase,
  GraduationCap,
  MapPin,
  Upload,
  CheckCircle2,
  AlertCircle,
  FileText,
} from "lucide-react";
import { CAREERS_CONFIG } from "@/config/careers";

interface ApplicationErrors {
  fullName?: string;
  email?: string;
  mobile?: string;
  currentLocation?: string;
  position?: string;
  qualification?: string;
  experience?: string;
  resume?: string;
  privacyConsent?: string;
}

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];

export function CareersSection() {
  const allPositions = [
    ...CAREERS_CONFIG.careerCategories,
    ...CAREERS_CONFIG.internshipOpportunities,
  ];

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [currentLocation, setCurrentLocation] = useState("");
  const [position, setPosition] = useState<string>(allPositions[0] ?? "");
  const [qualification, setQualification] = useState("");
  const [experience, setExperience] = useState("Fresher / 0–1 Years");
  const [additionalMessage, setAdditionalMessage] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [website, setWebsite] = useState(""); // Honeypot

  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  function selectPosition(title: string) {
    setPosition(title);
    document
      .getElementById("career-application-form")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  function validate(): ApplicationErrors {
    const next: ApplicationErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (mobile.trim().length < 7) {
      next.mobile = "Please enter a valid mobile number.";
    }
    if (currentLocation.trim().length < 2) {
      next.currentLocation = "Please enter your current city/location.";
    }
    if (!position) {
      next.position = "Please select a position.";
    }
    if (qualification.trim().length < 2) {
      next.qualification = "Please enter your highest qualification.";
    }
    if (!resumeFile) {
      next.resume = "Please upload your resume (PDF, DOC, or DOCX, max 5 MB).";
    } else {
      const lower = resumeFile.name.toLowerCase();
      if (!ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
        next.resume = "Only PDF, DOC, or DOCX files are accepted.";
      } else if (resumeFile.size > MAX_RESUME_BYTES) {
        next.resume = "Resume file size must be 5 MB or less.";
      }
    }
    if (!privacyConsent) {
      next.privacyConsent =
        "Please accept the privacy consent to submit your application.";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitStatus(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("fullName", fullName.trim());
      formData.append("email", email.trim());
      formData.append("phone", mobile.trim());
      formData.append("currentLocation", currentLocation.trim());
      formData.append("roleId", position);
      formData.append("qualification", qualification.trim());
      formData.append("experience", experience);
      formData.append("coverNote", additionalMessage.trim());
      formData.append("privacyConsent", String(privacyConsent));
      formData.append("website", website);
      if (resumeFile) {
        formData.append("resume", resumeFile);
      }

      const response = await fetch("/api/careers", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        setSubmitStatus({
          type: "error",
          text:
            data.message ||
            "Unable to submit your application right now. Please try again.",
        });
        return;
      }

      setSubmitStatus({
        type: "success",
        text:
          data.message ||
          "Thank you. Your application and resume have been submitted successfully.",
      });
      setFullName("");
      setEmail("");
      setMobile("");
      setCurrentLocation("");
      setQualification("");
      setAdditionalMessage("");
      setPrivacyConsent(false);
      setResumeFile(null);
      setErrors({});
    } catch {
      setSubmitStatus({
        type: "error",
        text: "A network error occurred while submitting your application.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-16">
      {/* Career Categories & Internship Opportunities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-xl border border-neutral-200 bg-white p-7 shadow-2xs">
          <div className="flex items-center gap-2.5 text-[#151515]">
            <Briefcase className="h-5 w-5 text-[#E30613]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold">
              Career Categories
            </h2>
          </div>
          <p className="mt-2 text-sm text-[#626262]">
            Explore disciplines across engineering, operations, design, and
            business functions.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {CAREERS_CONFIG.careerCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => selectPosition(cat)}
                className="rounded-lg border border-neutral-200 bg-[#F7F8FA] px-3 py-1.5 text-xs font-semibold text-[#151515] hover:border-[#E30613] hover:bg-[#FFF1F2] hover:text-[#E30613] transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-7 shadow-2xs">
          <div className="flex items-center gap-2.5 text-[#151515]">
            <GraduationCap className="h-5 w-5 text-[#E30613]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold">
              Internship Opportunities
            </h2>
          </div>
          <p className="mt-2 text-sm text-[#626262]">
            Structured learning tracks for students and recent graduates.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {CAREERS_CONFIG.internshipOpportunities.map((intern) => (
              <button
                key={intern}
                type="button"
                onClick={() => selectPosition(intern)}
                className="rounded-lg border border-[#E30613]/25 bg-[#FFF1F2] px-3 py-1.5 text-xs font-semibold text-[#A8000C] hover:bg-[#E30613] hover:text-white transition-colors"
              >
                {intern}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Vacancies (Displayed only when recruitment is open) */}
      {CAREERS_CONFIG.recruitmentOpen &&
      CAREERS_CONFIG.activeVacancies.length > 0 ? (
          <div>
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
                Active Openings
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#151515]">
                Current Vacancies &amp; Internships
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CAREERS_CONFIG.activeVacancies.map((vacancy) => (
                <article
                  key={vacancy.id}
                  className="rounded-xl border border-neutral-200 bg-white p-6 flex flex-col justify-between hover:border-[#E30613] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                          vacancy.type === "Internship"
                            ? "bg-[#FFF1F2] text-[#E30613]"
                            : "bg-[#F7F8FA] text-[#151515]"
                        }`}
                      >
                        {vacancy.type}
                      </span>
                      <span className="text-xs font-medium text-[#626262]">
                        {vacancy.category}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#151515]">
                      {vacancy.title}
                    </h3>
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[#626262]">
                      <MapPin className="h-3.5 w-3.5 text-[#E30613]" aria-hidden="true" />
                      <span>{vacancy.location}</span>
                    </div>
                    <p className="mt-3 text-sm text-[#626262] leading-relaxed">
                      {vacancy.summary}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-neutral-100">
                    <button
                      type="button"
                      onClick={() => selectPosition(vacancy.category)}
                      className="rounded-lg bg-[#151515] px-4 py-2 text-xs font-semibold text-white hover:bg-[#E30613] transition-colors"
                    >
                      Apply Now
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
      ) : (
        <div className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E30613]">
              Talent Network
            </p>
            <h2 className="mt-1 font-display text-lg font-bold text-[#151515]">
              Submit a General Application or Internship Enquiry
            </h2>
            <p className="mt-1 text-sm text-[#626262]">
              Select any discipline or internship track above and share your
              resume below—our team reviews submissions for upcoming roles in
              Bharuch, Gujarat.
            </p>
          </div>
        </div>
      )}

      {/* Application Form */}
      <div
        id="career-application-form"
        className="rounded-2xl border border-neutral-200 bg-[#F7F8FA] p-6 sm:p-10"
      >
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#151515]">
            Application Form
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#626262]">
            Submit your details and resume below to apply for full-time roles or
            internships at Sentiment Tech.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            <div className="hidden" aria-hidden="true">
              <label htmlFor="career-website">Website</label>
              <input
                id="career-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="career-fullName"
                  className="block text-sm font-medium text-[#151515] mb-1.5"
                >
                  Full Name <span className="text-[#E30613]">*</span>
                </label>
                <input
                  id="career-fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#151515] focus:border-[#E30613] focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#E30613]">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="career-email"
                  className="block text-sm font-medium text-[#151515] mb-1.5"
                >
                  Email Address <span className="text-[#E30613]">*</span>
                </label>
                <input
                  id="career-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#151515] focus:border-[#E30613] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#E30613]">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="career-mobile"
                  className="block text-sm font-medium text-[#151515] mb-1.5"
                >
                  Mobile Number <span className="text-[#E30613]">*</span>
                </label>
                <input
                  id="career-mobile"
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+91 00000 00000"
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#151515] focus:border-[#E30613] focus:outline-none"
                />
                {errors.mobile && (
                  <p className="mt-1 text-xs text-[#E30613]">{errors.mobile}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="career-location"
                  className="block text-sm font-medium text-[#151515] mb-1.5"
                >
                  Current Location <span className="text-[#E30613]">*</span>
                </label>
                <input
                  id="career-location"
                  type="text"
                  required
                  value={currentLocation}
                  onChange={(e) => setCurrentLocation(e.target.value)}
                  placeholder="City, State"
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#151515] focus:border-[#E30613] focus:outline-none"
                />
                {errors.currentLocation && (
                  <p className="mt-1 text-xs text-[#E30613]">
                    {errors.currentLocation}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label
                  htmlFor="career-position"
                  className="block text-sm font-medium text-[#151515] mb-1.5"
                >
                  Position Applied For <span className="text-[#E30613]">*</span>
                </label>
                <select
                  id="career-position"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#151515] focus:border-[#E30613] focus:outline-none"
                >
                  <optgroup label="Career Categories">
                    {CAREERS_CONFIG.careerCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Internship Opportunities">
                    {CAREERS_CONFIG.internshipOpportunities.map((intern) => (
                      <option key={intern} value={intern}>
                        {intern}
                      </option>
                    ))}
                  </optgroup>
                </select>
                {errors.position && (
                  <p className="mt-1 text-xs text-[#E30613]">{errors.position}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="career-qualification"
                  className="block text-sm font-medium text-[#151515] mb-1.5"
                >
                  Qualification <span className="text-[#E30613]">*</span>
                </label>
                <input
                  id="career-qualification"
                  type="text"
                  required
                  value={qualification}
                  onChange={(e) => setQualification(e.target.value)}
                  placeholder="e.g. B.Tech / BCA / MCA"
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#151515] focus:border-[#E30613] focus:outline-none"
                />
                {errors.qualification && (
                  <p className="mt-1 text-xs text-[#E30613]">
                    {errors.qualification}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="career-experience"
                  className="block text-sm font-medium text-[#151515] mb-1.5"
                >
                  Experience
                </label>
                <select
                  id="career-experience"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#151515] focus:border-[#E30613] focus:outline-none"
                >
                  <option value="Fresher / 0–1 Years">Fresher / 0–1 Years</option>
                  <option value="1–3 Years">1–3 Years</option>
                  <option value="3–5 Years">3–5 Years</option>
                  <option value="5+ Years">5+ Years</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="career-resume"
                className="block text-sm font-medium text-[#151515] mb-1.5"
              >
                Resume Upload (PDF, DOC, DOCX — max 5 MB){" "}
                <span className="text-[#E30613]">*</span>
              </label>
              <label
                htmlFor="career-resume"
                className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-lg border border-dashed border-neutral-300 bg-white px-4 py-4 cursor-pointer hover:border-[#E30613] transition-colors"
              >
                <div className="flex items-center gap-3">
                  {resumeFile ? (
                    <FileText className="h-5 w-5 text-[#E30613] shrink-0" aria-hidden="true" />
                  ) : (
                    <Upload className="h-5 w-5 text-[#626262] shrink-0" aria-hidden="true" />
                  )}
                  <span className="text-sm text-[#626262]">
                    {resumeFile
                      ? `${resumeFile.name} (${(resumeFile.size / 1024).toFixed(0)} KB)`
                      : "Choose your resume file"}
                  </span>
                </div>
                <span className="text-xs font-semibold text-[#E30613]">
                  {resumeFile ? "Replace File" : "Upload Resume"}
                </span>
                <input
                  id="career-resume"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="sr-only"
                  onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
                />
              </label>
              {errors.resume && (
                <p className="mt-1 text-xs text-[#E30613]">{errors.resume}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="career-message"
                className="block text-sm font-medium text-[#151515] mb-1.5"
              >
                Additional Message
              </label>
              <textarea
                id="career-message"
                rows={4}
                value={additionalMessage}
                onChange={(e) => setAdditionalMessage(e.target.value)}
                placeholder="Briefly describe your technical skills, projects, or availability..."
                className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#151515] focus:border-[#E30613] focus:outline-none"
              />
            </div>

            <div>
              <label className="flex items-start gap-2.5 text-xs sm:text-sm text-[#626262] cursor-pointer">
                <input
                  type="checkbox"
                  checked={privacyConsent}
                  onChange={(e) => setPrivacyConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-neutral-300 text-[#E30613] focus:ring-[#E30613]"
                />
                <span>
                  I consent to Sentiment Tech storing and reviewing my personal
                  details and resume for recruitment evaluation in accordance
                  with the{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-semibold text-[#E30613] underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {errors.privacyConsent && (
                <p className="mt-1 text-xs text-[#E30613]">
                  {errors.privacyConsent}
                </p>
              )}
            </div>

            {submitStatus && (
              <div
                role="status"
                className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-sm ${
                  submitStatus.type === "success"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                    : "border-red-200 bg-[#FFF1F2] text-[#A8000C]"
                }`}
              >
                {submitStatus.type === "success" ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-5 w-5 shrink-0 text-[#E30613]" aria-hidden="true" />
                )}
                <p>{submitStatus.text}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center rounded-lg bg-[#E30613] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A8000C] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? "Submitting Application..." : "Submit Application"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
