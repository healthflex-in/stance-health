import { NextResponse } from "next/server";
import { saveHennurWaitlistLead } from "@/lib/hennur-waitlist-sheet";

export const runtime = "nodejs";

function digits(value: unknown) {
  let mobile = String(value || "").replace(/\D/g, "");
  if (mobile.length === 12 && mobile.startsWith("91")) mobile = mobile.slice(2);
  else if (mobile.length === 11 && mobile.startsWith("0")) mobile = mobile.slice(1);
  return mobile;
}

const text = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);

export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const name = text(body.name, 120);
  const phone = digits(body.phone);
  if (!name || !/^[6-9]\d{9}$/.test(phone)) {
    return NextResponse.json({ error: "A name and a valid 10-digit mobile number are required" }, { status: 400 });
  }

  try {
    await saveHennurWaitlistLead({
      name,
      phone,
      pageUrl: text(body.pageUrl, 300),
      referrer: text(body.referrer, 300),
      utmSource: text(body.utmSource, 100),
      utmMedium: text(body.utmMedium, 100),
      utmCampaign: text(body.utmCampaign, 100),
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Hennur waitlist save failed", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "Could not save the sign-up" }, { status: 500 });
  }
}
