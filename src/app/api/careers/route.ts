import { NextResponse } from "next/server";

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const website = String(formData.get("website") ?? "").trim();
    if (website.length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Application received.",
      });
    }

    const fullName = String(formData.get("fullName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const currentLocation = String(formData.get("currentLocation") ?? "").trim();
    const roleId = String(formData.get("roleId") ?? "").trim();
    const qualification = String(formData.get("qualification") ?? "").trim();
    const experience = String(formData.get("experience") ?? "").trim();
    const coverNote = String(formData.get("coverNote") ?? "").trim();
    const privacyConsent = String(formData.get("privacyConsent") ?? "");
    const resume = formData.get("resume");

    if (fullName.length < 2 || fullName.length > 120) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid full name." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (phone.length < 7 || phone.length > 30) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid mobile number." },
        { status: 400 }
      );
    }

    if (!roleId) {
      return NextResponse.json(
        { ok: false, message: "Please select a position." },
        { status: 400 }
      );
    }

    if (privacyConsent !== "true") {
      return NextResponse.json(
        { ok: false, message: "Privacy consent is required." },
        { status: 400 }
      );
    }

    if (!(resume instanceof File) || resume.size === 0) {
      return NextResponse.json(
        { ok: false, message: "Please upload your resume file." },
        { status: 400 }
      );
    }

    const lowerName = resume.name.toLowerCase();
    if (!ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext))) {
      return NextResponse.json(
        { ok: false, message: "Only PDF, DOC, or DOCX resumes are accepted." },
        { status: 400 }
      );
    }

    if (resume.size > MAX_RESUME_BYTES) {
      return NextResponse.json(
        { ok: false, message: "Resume file size must be 5 MB or less." },
        { status: 400 }
      );
    }

    console.info("[Career Application]", {
      fullName,
      email,
      phone,
      currentLocation: currentLocation || "(not provided)",
      roleId,
      qualification: qualification || "(not provided)",
      experience: experience || "(not provided)",
      coverNoteLength: coverNote.length,
      resumeName: resume.name,
      resumeBytes: resume.size,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your application and resume have been received for review.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to process application submission." },
      { status: 400 }
    );
  }
}
