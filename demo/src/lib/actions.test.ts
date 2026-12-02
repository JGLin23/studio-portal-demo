import { describe, expect, it } from "vitest";

import { ALLOWED_DOC_TYPES, stockOf, validateRequest, type RequestInput } from "./actions";
import type { Artwork, DocMeta } from "./types";

const doc = (type: string): DocMeta => ({ name: "brief.pdf", type, size: 1024 });

const input = (over: Partial<RequestInput> = {}): RequestInput => ({
  service_title: "Book edit",
  service_type: "Editing",
  notes: "Two chapters.",
  document: null,
  ...over,
});

describe("request validation", () => {
  it("passes a filled-in form", () => {
    expect(validateRequest(input())).toEqual({});
  });

  it("requires a title and a service type", () => {
    const errors = validateRequest(input({ service_title: "  ", service_type: "" }));
    expect(errors.service_title).toBe("This field cannot be left empty");
    expect(errors.service_type).toBe("This field cannot be left empty");
  });

  it("enforces the column lengths from the original schema", () => {
    expect(validateRequest(input({ service_title: "x".repeat(101) })).service_title).toContain("at most `100`");
    expect(validateRequest(input({ service_type: "x".repeat(201) })).service_type).toContain("at most `200`");
    expect(validateRequest(input({ notes: "x".repeat(1001) })).notes).toContain("at most `1000`");
  });

  it("allows the longest values that still fit", () => {
    const errors = validateRequest(
      input({ service_title: "x".repeat(100), service_type: "x".repeat(200), notes: "x".repeat(1000) }),
    );
    expect(errors).toEqual({});
  });

  it("treats notes as optional", () => {
    expect(validateRequest(input({ notes: "" })).notes).toBeUndefined();
  });

  it("only accepts PDF and Word uploads", () => {
    for (const type of ALLOWED_DOC_TYPES) {
      expect(validateRequest(input({ document: doc(type) })).document).toBeUndefined();
    }
    expect(validateRequest(input({ document: doc("image/png") })).document).toContain("PDF or Word");
  });
});

describe("stock", () => {
  const artwork = (max: number, sold: number) => ({ max_copies: max, sold_copies: sold }) as Artwork;

  it("is what is left of the edition", () => {
    expect(stockOf(artwork(10, 3))).toBe(7);
    expect(stockOf(artwork(10, 0))).toBe(10);
  });

  it("never goes negative", () => {
    expect(stockOf(artwork(10, 12))).toBe(0);
  });
});
