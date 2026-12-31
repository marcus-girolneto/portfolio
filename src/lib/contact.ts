import { z } from "zod";
import { projectTypes, site } from "./site";
export const inquirySchema = z.object({
  name: z
    .string()
    .transform((value) => value.replace(/\s+/g, " ").trim())
    .pipe(z.string().min(1).max(100)),
  email: z.string().trim().max(254).pipe(z.email()),
  type: z.enum(projectTypes),
  message: z.string().trim().min(20).max(5000),
});
export type Inquiry = z.infer<typeof inquirySchema>;
export async function sendInquiry(
  inquiry: Inquiry,
  apiKey: string,
  fetcher: typeof fetch = fetch,
) {
  const response = await fetcher("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to: [site.email],
      reply_to: inquiry.email,
      subject: `${inquiry.type}: ${inquiry.name}`,
      text: `${inquiry.name} <${inquiry.email}>\n${inquiry.type}\n\n${inquiry.message}`,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok)
    throw new Error(`Email service returned ${response.status}`);
}
