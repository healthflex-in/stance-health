// "Stance Health Hennur Waitlist" Google Sheet
// https://docs.google.com/spreadsheets/d/1RTtoofNO-sFx-Fxgznabaaq2vQ2isMAxCG93R--Ppzs
//
// Rows are written by the sheet's own Apps Script ("Hennur Waitlist Form
// Connector", Extensions → Apps Script), deployed as a web app that runs as the
// sheet owner. The site posts each sign-up to it, so no service-account access
// to this sheet is needed. The script adds: Submitted At, Name, Phone, Centre,
// Page URL, Referrer, UTM Source/Medium/Campaign, Status ("New"), and skips a
// phone number that is already on the list.
//
// To change the script, use Deploy → Manage deployments → edit → New version so
// this URL stays the same.
const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwXX7OtzIemg2ACQ1xJlqTTWeuEO0RzsL70y5FNipo7zslvuwxeDdYb22Z__zwxBN3h1A/exec";

export type HennurWaitlistLead = {
  name: string;
  phone: string;
  pageUrl?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
};

export async function saveHennurWaitlistLead(lead: HennurWaitlistLead) {
  const body = new URLSearchParams({
    name: lead.name,
    phone: lead.phone,
    centre: "Hennur",
    pageUrl: lead.pageUrl ?? "",
    referrer: lead.referrer ?? "",
    utm_source: lead.utmSource ?? "",
    utm_medium: lead.utmMedium ?? "",
    utm_campaign: lead.utmCampaign ?? "",
  });
  // Apps Script answers with a redirect to the script output; fetch follows it.
  const response = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    body,
    redirect: "follow",
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Apps Script responded ${response.status}`);
  const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!result?.ok) throw new Error(`Apps Script did not save the row: ${result?.error ?? "no JSON response"}`);
}
