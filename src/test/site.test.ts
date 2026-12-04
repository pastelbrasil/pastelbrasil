import { describe, expect, it } from "vitest";

import { WHATSAPP_MESSAGES, whatsappUrl } from "@/lib/site";

describe("whatsappUrl", () => {
  it("points at the restaurant's WhatsApp number", () => {
    expect(whatsappUrl()).toBe("https://wa.me/351914726574");
  });

  it("pre-fills the group lunch message", () => {
    const url = new URL(whatsappUrl(WHATSAPP_MESSAGES.group));

    expect(url.origin + url.pathname).toBe("https://wa.me/351914726574");
    expect(url.searchParams.get("text")).toBe(WHATSAPP_MESSAGES.group);
  });
});
