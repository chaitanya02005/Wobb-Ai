import { describe, it, expect } from "vitest";
import { extractProfiles, filterProfiles } from "@/lib/dataHelpers";

describe("extractProfiles", () => {
  it("returns an array of profiles for instagram", () => {
    const profiles = extractProfiles("instagram");
    expect(profiles.length).toBeGreaterThan(0);
    profiles.forEach((p) => {
      expect(p).toHaveProperty("user_id");
      expect(p).toHaveProperty("fullname");
      expect(p).toHaveProperty("followers");
    });
  });

  it("returns an array of profiles for youtube", () => {
    const profiles = extractProfiles("youtube");
    expect(profiles.length).toBeGreaterThan(0);
  });

  it("returns an array of profiles for tiktok", () => {
    const profiles = extractProfiles("tiktok");
    expect(profiles.length).toBeGreaterThan(0);
  });
});

describe("filterProfiles", () => {
  it("returns all profiles when query is empty", () => {
    const all = extractProfiles("instagram");
    const filtered = filterProfiles(all, "");
    expect(filtered).toEqual(all);
  });

  it("filters by fullname (case-insensitive)", () => {
    const all = extractProfiles("instagram");
    const filtered = filterProfiles(all, "Cristiano");
    expect(filtered.length).toBeGreaterThan(0);
    filtered.forEach((p) => {
      const matches =
        p.fullname.toLowerCase().includes("cristiano") ||
        (p.username ?? "").toLowerCase().includes("cristiano");
      expect(matches).toBe(true);
    });
  });

  it("filters by username (case-insensitive)", () => {
    const all = extractProfiles("instagram");
    const filtered = filterProfiles(all, "INSTAGRAM");
    expect(filtered.length).toBeGreaterThan(0);
  });

  it("returns empty array for non-matching query", () => {
    const all = extractProfiles("instagram");
    const filtered = filterProfiles(all, "xyznonexistent12345");
    expect(filtered).toHaveLength(0);
  });

  it("handles profiles with missing username (YouTube)", () => {
    const all = extractProfiles("youtube");
    // Should not throw even for profiles without username
    expect(() => filterProfiles(all, "test")).not.toThrow();
  });
});
