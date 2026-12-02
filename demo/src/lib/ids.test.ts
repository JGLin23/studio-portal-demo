import { afterEach, describe, expect, it, vi } from "vitest";

import { newRequestId, uuid } from "./ids";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("request ids", () => {
  it("looks like R-XX12345, the id the original generated", () => {
    for (let i = 0; i < 50; i++) {
      expect(newRequestId(new Set())).toMatch(/^R-[A-Z]{2}\d{5}$/);
    }
  });

  it("never returns an id that is already in use", () => {
    vi.spyOn(Math, "random")
      .mockReturnValueOnce(0) // A
      .mockReturnValueOnce(0) // A
      .mockReturnValueOnce(0) // 00000
      .mockReturnValueOnce(0.5) // N
      .mockReturnValueOnce(0.5) // N
      .mockReturnValueOnce(0.5); // 50000
    expect(newRequestId(new Set(["R-AA00000"]))).toBe("R-NN50000");
  });
});

describe("uuid", () => {
  it("produces a v4-shaped id", () => {
    expect(uuid()).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });
});
