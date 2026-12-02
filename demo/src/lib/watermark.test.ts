import { describe, expect, it } from "vitest";

import { assertJpeg, padWatermarkText } from "./watermark";

describe("watermark text padding", () => {
  it("pads both ends and stretches every space, like the PHP original", () => {
    // 10 spaces either side; the single space inside becomes 15.
    expect(padWatermarkText("Acme Studio")).toBe(
      " ".repeat(10) + "Acme" + " ".repeat(15) + "Studio" + " ".repeat(10),
    );
  });

  it("leaves a single word alone apart from the outer padding", () => {
    expect(padWatermarkText("Studio")).toBe(" ".repeat(10) + "Studio" + " ".repeat(10));
  });

  it("handles empty text without throwing", () => {
    expect(padWatermarkText("")).toBe(" ".repeat(20));
  });
});

describe("upload guard", () => {
  it("accepts a JPEG", () => {
    expect(() => assertJpeg({ type: "image/jpeg" } as File)).not.toThrow();
  });

  it("refuses anything else", () => {
    expect(() => assertJpeg({ type: "image/png" } as File)).toThrow("Only JPEG uploads are allowed.");
    expect(() => assertJpeg({ type: "application/pdf" } as File)).toThrow("Only JPEG uploads are allowed.");
  });
});
