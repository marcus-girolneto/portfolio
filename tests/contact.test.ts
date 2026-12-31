import { afterEach, describe, expect, it, vi } from "vitest";
import { submitInquiry } from "../src/app/actions/contact";
import { inquirySchema, sendInquiry } from "../src/lib/contact";
const valid = {
  name: "Ana Souza",
  email: "ana@example.com",
  type: "Contract project",
  message: "We need a billing portal for our clinics.",
};
const initial = { status: "idle" as const, invalid: [], values: {} };
const form = (values: Record<string, string>) => {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
};
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
describe("contact inquiry", () => {
  it("sends only to the site owner and replies to the visitor", async () => {
    const fetcher = vi.fn(async () => new Response("{}"));
    await sendInquiry(inquirySchema.parse(valid), "key", fetcher);
    const [, init] = fetcher.mock.calls[0] as unknown as [string, RequestInit];
    const body = JSON.parse(String(init.body));
    expect(body.to).toEqual(["marcus.girolneto@gmail.com"]);
    expect(body.reply_to).toBe("ana@example.com");
    expect(body.text).toContain(valid.message);
  });
  it("removes line breaks from the name used in the subject", () => {
    expect(
      inquirySchema.parse({ ...valid, name: "Ana\r\nBcc: x@example.com" }).name,
    ).toBe("Ana Bcc: x@example.com");
  });
  it("names each invalid field and sends nothing", async () => {
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    vi.stubEnv("RESEND_API_KEY", "key");
    const state = await submitInquiry(
      initial,
      form({ name: " ", email: "no", type: "Other", message: "short" }),
    );
    expect(state.status).toBe("invalid");
    expect(new Set(state.invalid)).toEqual(
      new Set(["name", "email", "type", "message"]),
    );
    expect(fetcher).not.toHaveBeenCalled();
  });
  it("drops submissions that fill the hidden field", async () => {
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    vi.stubEnv("RESEND_API_KEY", "key");
    await submitInquiry(initial, form({ ...valid, website: "spam" }));
    expect(fetcher).not.toHaveBeenCalled();
  });
  it("reports failure when the key is missing or the service refuses", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("{}", { status: 403 })),
    );
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await submitInquiry(initial, form(valid))).status).toBe("failed");
    vi.stubEnv("RESEND_API_KEY", "key");
    const refused = await submitInquiry(initial, form(valid));
    expect(refused.status).toBe("failed");
    expect(refused.values.message).toBe(valid.message);
  });
  it("never logs a malformed key", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string, init: RequestInit) => {
        new Request(url, init);
        return new Response("{}");
      }),
    );
    vi.stubEnv("RESEND_API_KEY", "placeholder\nvalue");
    const state = await submitInquiry(initial, form(valid));
    expect(state.status).toBe("failed");
    expect(JSON.stringify(log.mock.calls)).not.toContain("placeholder");
  });
  it("confirms a delivered message", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("{}")),
    );
    vi.stubEnv("RESEND_API_KEY", "key");
    expect((await submitInquiry(initial, form(valid))).status).toBe("sent");
  });
});
