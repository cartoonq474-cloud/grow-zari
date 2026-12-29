import { NextResponse } from "next/server";
import { z } from "zod";
import { siteConfig } from "@/lib/site-config";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(40).optional().default(""),
  website: z
    .string()
    .trim()
    .max(250)
    .optional()
    .default("")
    .refine(
      (val) => {
        if (!val) return true;
        try {
          const parsed = new URL(val);
          return parsed.protocol === "http:" || parsed.protocol === "https:";
        } catch {
          return false;
        }
      },
      { message: "Please include https:// or http:// in the website URL." }
    ),
  service: z.string().trim().min(1).max(80),
  industry: z.string().trim().min(1).max(80),
  market: z.string().trim().max(80).optional().default("Both Nepal & Global"),
  message: z
    .string()
    .trim()
    .min(10, "Please share a short note about your project (at least 10 characters).")
    .max(3000),
  companyCheck: z.string().optional().default(""),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || "Please check the required form fields.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  // Honeypot trap
  if (parsed.data.companyCheck && parsed.data.companyCheck.length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Thank you. Your enquiry has been recorded.",
    });
  }

  const payload = parsed.data;
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;

  if (web3FormsKey) {
    try {
      const upstream = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `Grow Zari Brief: ${payload.service} (${payload.industry})`,
          from_name: payload.name,
          email: payload.email,
          phone: payload.phone,
          website: payload.website,
          industry: payload.industry,
          market: payload.market,
          message: payload.message,
        }),
      });
      if (!upstream.ok) {
        return NextResponse.json(
          {
            error: `Delivery service returned an error. Please email ${siteConfig.contact.email} directly.`,
          },
          { status: 502 }
        );
      }
      return NextResponse.json({
        ok: true,
        delivered: true,
        message:
          "Your project brief has been sent to the Grow Zari team. We will review your context and reply directly.",
      });
    } catch {
      return NextResponse.json(
        {
          error: `Could not complete delivery. Please email ${siteConfig.contact.email} directly.`,
        },
        { status: 502 }
      );
    }
  }

  // Validated local/preview mode before WEB3FORMS_ACCESS_KEY is set
  return NextResponse.json({
    ok: true,
    delivered: false,
    message: `Your brief passed validation and is logged for demo preview. Before production launch, set WEB3FORMS_ACCESS_KEY or email ${siteConfig.contact.email} directly.`,
  });
}
