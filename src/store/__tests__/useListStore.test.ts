import { describe, it, expect, beforeEach } from "vitest";
import { useListStore } from "@/store/useListStore";
import type { Platform } from "@/types";

function makeItem(username: string, platform: Platform = "instagram") {
  return {
    username,
    fullname: `${username} Full Name`,
    picture: "https://example.com/pic.jpg",
    platform,
    followers: 100000,
    is_verified: true,
  };
}

describe("useListStore", () => {
  beforeEach(() => {
    // Reset store between tests
    useListStore.setState({ items: {} });
  });

  it("starts with an empty list", () => {
    const { items } = useListStore.getState();
    expect(Object.keys(items)).toHaveLength(0);
  });

  it("adds a profile to the list", () => {
    const item = makeItem("cristiano");
    useListStore.getState().addToList(item);

    const { items } = useListStore.getState();
    expect(items["cristiano"]).toEqual(item);
    expect(Object.keys(items)).toHaveLength(1);
  });

  it("handles duplicates — same username overwrites, no duplication", () => {
    const item1 = makeItem("cristiano");
    const item2 = { ...makeItem("cristiano"), followers: 999999 };

    useListStore.getState().addToList(item1);
    useListStore.getState().addToList(item2);

    const { items } = useListStore.getState();
    expect(Object.keys(items)).toHaveLength(1);
    expect(items["cristiano"].followers).toBe(999999);
  });

  it("removes a profile from the list", () => {
    useListStore.getState().addToList(makeItem("cristiano"));
    useListStore.getState().addToList(makeItem("instagram"));

    useListStore.getState().removeFromList("cristiano");

    const { items } = useListStore.getState();
    expect(Object.keys(items)).toHaveLength(1);
    expect(items["cristiano"]).toBeUndefined();
    expect(items["instagram"]).toBeDefined();
  });

  it("removing a non-existent profile is a no-op", () => {
    useListStore.getState().addToList(makeItem("cristiano"));
    useListStore.getState().removeFromList("nonexistent");

    const { items } = useListStore.getState();
    expect(Object.keys(items)).toHaveLength(1);
  });

  it("clears all items", () => {
    useListStore.getState().addToList(makeItem("cristiano"));
    useListStore.getState().addToList(makeItem("instagram"));
    useListStore.getState().addToList(makeItem("khaby.lame", "tiktok"));

    useListStore.getState().clearList();

    const { items } = useListStore.getState();
    expect(Object.keys(items)).toHaveLength(0);
  });

  it("preserves items from different platforms independently", () => {
    useListStore.getState().addToList(makeItem("creator1", "instagram"));
    useListStore.getState().addToList(makeItem("creator2", "youtube"));
    useListStore.getState().addToList(makeItem("creator3", "tiktok"));

    const { items } = useListStore.getState();
    expect(Object.keys(items)).toHaveLength(3);
    expect(items["creator1"].platform).toBe("instagram");
    expect(items["creator2"].platform).toBe("youtube");
    expect(items["creator3"].platform).toBe("tiktok");
  });
});
