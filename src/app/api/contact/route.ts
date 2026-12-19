import { NextResponse } from "next/server";

const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") ?? "";

    let fullName = "";
    let email = "";
    let phone = "";
    let company = "";
    let service = "General Enquiry";
    let budget = "To be discussed";
    let message = "";
    let website = "";
    let attachmentInfo: { name: string; size: number } | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      website = String(formData.get("website") ?? "").trim();
      fullName = String(formData.get("fullName") ?? "").trim();
      email = String(formData.get("email") ?? "").trim();
      phone = String(formData.get("phone") ?? "").trim();
      company = String(formData.get("company") ?? "").trim();
      service = String(formData.get("service") ?? "General Enquiry").trim();
      budget = String(formData.get("budget") ?? "To be discussed").trim();
      message = String(formData.get("message") ?? "").trim();

      const file = formData.get("attachment");
      if (file instanceof File && file.size > 0) {
        if (file.size > MAX_ATTACHMENT_BYTES) {
          return NextResponse.json(
            { ok: false, message: "Attachment must be 10 MB or less." },
            { status: 400 }
          );
        }
        attachmentInfo = { name: file.name, size: file.size };
      }
    } else {
      const body = (await request.json()) as Record<string, unknown>;
      website = typeof body.website === "string" ? body.website.trim() : "";
      fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
      email = typeof body.email === "string" ? body.email.trim() : "";
      phone = typeof body.phone === "string" ? body.phone.trim() : "";
      company = typeof body.company === "string" ? body.company.trim() : "";
      service =
        typeof body.service === "string"
          ? body.service.trim()
          : "General Enquiry";
      budget =
        typeof body.budget === "string"
          ? body.budget.trim()
          : "To be discussed";
      message = typeof body.message === "string" ? body.message.trim() : "";
    }

    if (website.length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you. Your enquiry has been received.",
      });
    }

    if (fullName.length < 2 || fullName.length > 120) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid full name." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 15 || message.length > 4000) {
      return NextResponse.json(
        {
          ok: false,
          message: "Project description must be between 15 and 4000 characters.",
        },
        { status: 400 }
      );
    }

    console.info("[Contact Enquiry]", {
      fullName,
      email,
      phone: phone || "(not provided)",
      company: company || "(not provided)",
      service,
      budget,
      messageLength: message.length,
      attachment: attachmentInfo,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your enquiry has been received and our team will respond during business hours.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
