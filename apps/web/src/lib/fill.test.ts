import { describe, expect, it } from "vitest";
import { fill } from "./fill";

describe("fill", () => {
  it("replaces known keys and keeps unknown ones", () => {
    expect(fill("{name} has {count} {thing}", { name: "Бат", count: 3 })).toBe("Бат has 3 {thing}");
  });
});
