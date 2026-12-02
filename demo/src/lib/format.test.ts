import { describe, expect, it } from "vitest";

import {
  fileSize,
  formatDate,
  formatDateTime,
  humanize,
  isoDay,
  money,
  monthLabel,
  plainNumber,
  ucfirstSpaced,
} from "./format";

describe("money", () => {
  it("prints dollars the way the PHP helper did", () => {
    expect(money(1234.5)).toBe("$1,234.50");
    expect(money(0)).toBe("$0.00");
    expect(money(9)).toBe("$9.00");
  });

  it("treats a missing price as zero", () => {
    expect(money(null)).toBe("$0.00");
    expect(money(undefined)).toBe("$0.00");
  });

  it("formats a bare number without the currency", () => {
    expect(plainNumber(1234.567)).toBe("1,234.57");
    expect(plainNumber(12)).toBe("12");
  });
});

describe("dates", () => {
  // Local-time strings, so the assertions hold in any timezone.
  it("formats date and time like 'M d, Y H:i'", () => {
    expect(formatDateTime("2026-11-23T09:05:00")).toBe("Nov 23, 2026 09:05");
    expect(formatDateTime(null)).toBe("Unknown");
  });

  it("formats a date without the time", () => {
    expect(formatDate("2026-11-23T09:05:00")).toBe("Nov 23, 2026");
  });

  it("produces the yyyy-mm-dd key used by the admin filter", () => {
    expect(isoDay("2026-01-05T23:59:00")).toBe("2026-01-05");
  });

  it("labels a month by index", () => {
    expect(monthLabel(0)).toBe("Jan");
    expect(monthLabel(10)).toBe("Nov");
  });
});

describe("labels", () => {
  it("humanizes snake_case the CakePHP way", () => {
    expect(humanize("in_progress")).toBe("In Progress");
    expect(humanize("pending")).toBe("Pending");
  });

  it("keeps the rest of the words lower case", () => {
    expect(ucfirstSpaced("in_progress")).toBe("In progress");
    expect(ucfirstSpaced("completed")).toBe("Completed");
  });
});

describe("file sizes", () => {
  it("picks a sensible unit", () => {
    expect(fileSize(512)).toBe("512 B");
    expect(fileSize(2048)).toBe("2.0 KB");
    expect(fileSize(5 * 1024 * 1024)).toBe("5.0 MB");
  });
});
