"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, ArrowRight, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const SERVICE_OPTIONS = [
  { value: "full-growth-stack", label: "Full Growth Stack (IT + Marketing)" },
  { value: "web-design", label: "Web Design & Conversion Architecture" },
  { value: "web-development", label: "SEO-First Web Development" },
  { value: "mobile-app-development", label: "Mobile App Development" },
  { value: "seo", label: "Search Engine Optimization / AI Search" },
  { value: "digital-marketing", label: "Holistic Digital Marketing & Paid" },
  { value: "social-media-marketing", label: "Social Media Marketing" },
  { value: "video-editing", label: "Video Editing & Short-Form Reels" },
  { value: "audit-quote", label: "Technical & SEO Audit Quote" },
  { value: "consultation", label: "Strategy Consultation Only" },
  { value: "white-label", label: "White-Label Agency Partnership" },
] as const;

const INDUSTRY_OPTIONS = [
  { value: "travel-and-trekking", label: "Travel & Trekking" },
  { value: "ecommerce", label: "E-Commerce" },
  { value: "saas-and-ai", label: "SaaS & AI Companies" },
  { value: "b2b-and-manufacturing", label: "B2B & Manufacturing" },
  { value: "hvac", label: "Local HVAC" },
  { value: "plumbing", label: "Local Plumbing" },
  { value: "other", label: "Other Industry" },
] as const;

export function ProjectBriefForm({
  defaultService = "full-growth-stack",
  defaultIndustry = "travel-and-trekking",
}: {
  defaultService?: string;
  defaultIndustry?: string;
  tone?: "light" | "dark";
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [service, setService] = useState(
    SERVICE_OPTIONS.some((o) => o.value === defaultService)
      ? defaultService
      : "full-growth-stack"
  );
  const [industry, setIndustry] = useState(
    INDUSTRY_OPTIONS.some((o) => o.value === defaultIndustry)
      ? defaultIndustry
      : "travel-and-trekking"
  );
  const [market, setMarket] = useState("Both Nepal & Global");
  const [message, setMessage] = useState("");
  const [companyCheck, setCompanyCheck] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qsService = params.get("service");
    const qsIndustry = params.get("industry");
    if (qsService && SERVICE_OPTIONS.some((o) => o.value === qsService)) {
      setService(qsService);
    }
    if (qsIndustry && INDUSTRY_OPTIONS.some((o) => o.value === qsIndustry)) {
      setIndustry(qsIndustry);
    }
  }, []);

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const mailtoFallback = () => {
    const subject = encodeURIComponent(`Grow Zari Enquiry — ${service} (${industry})`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nWebsite: ${website}\nService: ${service}\nIndustry: ${industry}\nMarket: ${market}\n\nProject context:\n${message}`
    );
    return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
      if (name.trim().length < 2) {
        setStatus("error");
        setFeedback("Please enter your name.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setStatus("error");
        setFeedback("Please enter a valid email address.");
        return;
      }
      if (website.trim()) {
        try {
          const parsed = new URL(website.trim());
          if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
            throw new Error("Invalid protocol");
          }
        } catch {
          setStatus("error");
          setFeedback("Please include https:// or http:// in the website URL.");
          return;
        }
      }
      if (message.trim().length < 10) {
        setStatus("error");
        setFeedback(
          "Please share a short note about your project (at least 10 characters)."
        );
        return;
      }
      if (companyCheck && companyCheck.length > 0) {
        setStatus("success");
        setFeedback("Thank you. Your enquiry has been recorded.");
        return;
      }
      setStatus("success");
      setFeedback(
        `Your brief passed validation in this static preview. To send it directly right now, click "Open in email app" or email ${siteConfig.contact.email}.`
      );
      return;
    }

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          website,
          service,
          industry,
          market,
          message,
          companyCheck,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data?.error || "Please review the required fields and try again."
        );
        return;
      }
      setStatus("success");
      setFeedback(
        data?.message ||
          "Your project brief has been received. A written reply will follow after reviewing your URL and goals."
      );
    } catch {
      setStatus("error");
      setFeedback(
        "Unable to reach the form endpoint right now. Please email us directly below."
      );
    }
  }

  const labelClass = "block text-[13px] font-semibold mb-1.5 text-[#062654]";
  const inputClass =
    "w-full rounded-[10px] border border-[#DCE7F0] bg-[#F7FAFC] px-3.5 py-2.5 text-[14.5px] text-[#062654] placeholder:text-[#7E8FA6] transition-colors outline-none focus:bg-[#FFFFFF] focus:border-[#145CC2]";

  if (status === "success") {
    return (
      <div
        className="border border-[#54CE95] bg-[#E5F7EE] text-[#062654] rounded-[22px] p-7 space-y-4 shadow-[0_12px_32px_rgba(2,22,57,0.06)]"
        role="status"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 shrink-0 mt-0.5 text-[#0E6E4E]" />
          <div className="space-y-2">
            <h3 className="font-display text-[20px] font-bold">
              Brief received
            </h3>
            <p className="text-[14.5px] leading-relaxed text-[#475569]">
              {feedback}
            </p>
            <p className="text-[13px] text-[#5A6B82]">
              Submitting this form starts a conversation; no meeting or quote is
              automatically confirmed. For urgent follow-up, email{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="underline text-[#145CC2] font-semibold"
              >
                {siteConfig.contact.email}
              </a>{" "}
              or call {siteConfig.contact.phoneDisplay}.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setMessage("");
              }}
              className="mt-2 text-[13px] font-semibold text-[#145CC2] underline underline-offset-4 cursor-pointer"
            >
              Send another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#DCE7F0] bg-[#FFFFFF] rounded-[22px] shadow-[0_16px_42px_rgba(2,22,57,0.07)] p-6 sm:p-8 space-y-5"
      noValidate
    >
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="gz-company-check">Leave empty</label>
        <input
          id="gz-company-check"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyCheck}
          onChange={(e) => setCompanyCheck(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="gz-name" className={labelClass}>
            Your name <span className="text-[#145CC2]">*</span>
          </label>
          <input
            id="gz-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="gz-email" className={labelClass}>
            Work email <span className="text-[#145CC2]">*</span>
          </label>
          <input
            id="gz-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="gz-phone" className={labelClass}>
            Phone / WhatsApp
          </label>
          <input
            id="gz-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+977 or international"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="gz-website" className={labelClass}>
            Website URL (if live)
          </label>
          <input
            id="gz-website"
            type="url"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://example.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="gz-service" className={labelClass}>
            Primary focus <span className="text-[#145CC2]">*</span>
          </label>
          <select
            id="gz-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={inputClass}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="gz-industry" className={labelClass}>
            Industry <span className="text-[#145CC2]">*</span>
          </label>
          <select
            id="gz-industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className={inputClass}
          >
            {INDUSTRY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="gz-market" className={labelClass}>
          Target market
        </label>
        <select
          id="gz-market"
          value={market}
          onChange={(e) => setMarket(e.target.value)}
          className={inputClass}
        >
          <option value="Both Nepal & Global">Both Nepal &amp; Global</option>
          <option value="Nepal / South Asia">Nepal / South Asia</option>
          <option value="United States / Canada">United States / Canada</option>
          <option value="United Kingdom / Europe">United Kingdom / Europe</option>
          <option value="Australia / New Zealand">Australia / New Zealand</option>
        </select>
      </div>

      <div>
        <label htmlFor="gz-message" className={labelClass}>
          What are you trying to fix or build? <span className="text-[#145CC2]">*</span>
        </label>
        <textarea
          id="gz-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your main goal, whether you already have a website, and any launch or organic visibility constraints."
          className={inputClass}
        />
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="text-[13.5px] rounded-[10px] border border-[#062654]/25 bg-[#EBF3FC] px-3.5 py-2.5 text-[#062654]"
        >
          {feedback}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <a
          href={mailtoFallback()}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5A6B82] hover:text-[#145CC2] transition-colors"
        >
          <Mail className="h-4 w-4" />
          Open in email app
        </a>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="namina-btn-primary cursor-pointer disabled:opacity-60"
        >
          <span>{status === "submitting" ? "Sending brief..." : "Send Project Brief"}</span>
          <span className="namina-btn-arrow" aria-hidden="true">
            <ArrowRight className="h-4 w-4" />
          </span>
        </button>
      </div>

      <p className="text-[12px] leading-relaxed border-t border-[#DCE7F0] pt-4 text-[#5A6B82]">
        Security note: Do not send website passwords, Search Console logins, or
        confidential customer files in this initial message. Read-only access is
        arranged securely only after scope is agreed.
      </p>
    </form>
  );
}
