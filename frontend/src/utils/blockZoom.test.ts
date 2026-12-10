import { describe, expect, it } from "vitest";
import { blockPageZoom } from "./blockZoom";

describe("blockPageZoom", () => {
  it("cancels iOS pinch gesture events", () => {
    const doc = new EventTarget();
    blockPageZoom(doc);
    for (const name of ["gesturestart", "gesturechange"]) {
      const e = new Event(name, { cancelable: true });
      doc.dispatchEvent(e);
      expect(e.defaultPrevented).toBe(true);
    }
  });
});
