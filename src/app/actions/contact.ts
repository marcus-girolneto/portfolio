"use server";
import { inquirySchema, sendInquiry } from "@/lib/contact";
export type ContactState = {
  status: "idle" | "sent" | "invalid" | "failed";
  invalid: string[];
  values: Record<string, string>;
};
export async function submitInquiry(
  _previous: ContactState,
  form: FormData,
): Promise<ContactState> {
  const values = Object.fromEntries(
    ["name", "email", "type", "message"].map((field) => [
      field,
      String(form.get(field) ?? "").slice(0, 6000),
    ]),
  );
  if (form.get("website")) return { status: "sent", invalid: [], values: {} };
  const parsed = inquirySchema.safeParse(values);
  if (!parsed.success)
    return {
      status: "invalid",
      invalid: parsed.error.issues.map((issue) => String(issue.path[0])),
      values,
    };
  const apiKey = process.env.RESEND_API_KEY;
  try {
    if (!apiKey || /\s/.test(apiKey))
      throw new Error("RESEND_API_KEY is not configured");
    await sendInquiry(parsed.data, apiKey);
    return { status: "sent", invalid: [], values: {} };
  } catch (error) {
    console.error(
      "Contact form delivery failed:",
      error instanceof Error ? error.message : "unknown error",
    );
    return { status: "failed", invalid: [], values };
  }
}
