import { describe, expect, it } from "vitest";

import { OPENING_HOURS, WHATSAPP_MESSAGES, isClosedWeekday, whatsappUrl } from "@/lib/site";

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

describe("opening hours", () => {
  it("is open from Monday to Saturday", () => {
    expect(OPENING_HOURS.openDaysLabel).toBe("Segunda a Sábado");
    for (const day of [1, 2, 3, 4, 5, 6]) {
      expect(isClosedWeekday(day)).toBe(false);
    }
  });

  it("is closed on Sunday", () => {
    expect(isClosedWeekday(0)).toBe(true);
    expect(`${OPENING_HOURS.closedDayLabel}: ${OPENING_HOURS.closedLabel}`).toBe(
      "Domingo: Fechado",
    );
  });
});
