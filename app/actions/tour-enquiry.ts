"use server";

import { sendEnquiryMail } from "@/lib/mailer";

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message: string;
};

const HOTELS: Record<string, string> = {
  "5-star": "5 Star",
  "4-star": "4 Star",
  "3-star": "3 Star",
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const fail = (message: string): EnquiryState => ({ status: "error", message });

export async function sendTourEnquiry(
  _previous: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  /* Read a single-line field, trimmed and limited in length. */
  const field = (name: string, max = 150) => {
    const value = formData.get(name);
    return typeof value === "string"
      ? value.replace(/\s+/g, " ").trim().slice(0, max)
      : "";
  };

  const success: EnquiryState = {
    status: "success",
    message: "Thank you! Our travel expert will contact you shortly.",
  };

  // Hidden field that people never see; only bots fill it in.
  if (field("website")) return success;

  const name = field("name");
  const email = field("email");
  const phone = field("phone", 30);
  const tourCode = field("tourCode", 50);
  const tourTitle = field("tourTitle", 250);
  const date = field("date", 10);
  const travelers = field("travelers", 5);
  const nights = field("nights", 5);
  const rawNotes = formData.get("requirements");
  const requirements =
    typeof rawNotes === "string" ? rawNotes.trim().slice(0, 3000) : "";

  if (!name) return fail("Please enter your name.");
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
    return fail("Please enter a valid email address.");
  }
  if (phone.replace(/\D/g, "").length < 7 || !/^[\d\s()+.-]+$/.test(phone)) {
    return fail("Please enter a valid mobile number.");
  }
  for (const count of [travelers, nights]) {
    if (count && !/^[1-9]\d*$/.test(count)) {
      return fail("Travelers and nights must be whole numbers of 1 or more.");
    }
  }

  const rows: [string, string][] = [
    ["Tour Code", tourCode],
    ["Tour", tourTitle],
    ["Full Name", name],
    ["Email", email],
    ["Mobile Number", phone],
    ["Tour Date", date],
    ["Number of Travelers", travelers],
    ["Number of Nights", nights],
    ["Hotel", HOTELS[field("hotel")] ?? ""],
    ["Additional Requirements", requirements],
  ];
  const filled = rows.map(([label, value]) => [label, value || "Not provided"]);

  try {
    await sendEnquiryMail({
      subject: `Tour enquiry${tourCode ? ` [${tourCode}]` : ""}: ${tourTitle || "Website"} - ${name}`,
      replyTo: { name, address: email },
      text: filled.map(([label, value]) => `${label}: ${value}`).join("\n"),
      html: `<h2>New tour enquiry</h2><table cellpadding="8" style="border-collapse:collapse">${filled
        .map(
          ([label, value]) =>
            `<tr><th align="left" valign="top" style="border:1px solid #ddd">${label}</th><td style="border:1px solid #ddd">${escapeHtml(value).replace(/\r?\n/g, "<br>")}</td></tr>`,
        )
        .join("")}</table>`,
    });
  } catch (error) {
    console.error("Tour enquiry email failed:", error);
    return fail(
      "Sorry, we could not send your enquiry. Please try again, or call us on +91 9969422936.",
    );
  }

  return success;
}
