import { describe, it, expect } from "vitest";
import { formatFollowers, formatEngagementRate } from "@/lib/formatters";

describe("formatFollowers", () => {
  it("formats millions", () => {
    expect(formatFollowers(1500000)).toBe("1.5M");
    expect(formatFollowers(1000000)).toBe("1.0M");
    expect(formatFollowers(250000000)).toBe("250.0M");
  });

  it("formats thousands", () => {
    expect(formatFollowers(1500)).toBe("1.5K");
    expect(formatFollowers(999999)).toBe("1000.0K");
    expect(formatFollowers(10000)).toBe("10.0K");
  });

  it("returns raw number for small values", () => {
    expect(formatFollowers(999)).toBe("999");
    expect(formatFollowers(0)).toBe("0");
    expect(formatFollowers(1)).toBe("1");
  });
});

describe("formatEngagementRate", () => {
  it("formats rate as percentage (multiplies by 100)", () => {
    expect(formatEngagementRate(0.05)).toBe("5.00%");
    expect(formatEngagementRate(0.0125)).toBe("1.25%");
  });

  it("handles zero", () => {
    expect(formatEngagementRate(0)).toBe("0.00%");
  });

  it("handles small rates", () => {
    expect(formatEngagementRate(0.000544)).toBe("0.05%");
  });
});
