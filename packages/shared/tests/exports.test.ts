import { describe, expect, it } from "vitest";
import { DEFAULT_CONFIG_VALUES } from "../src/index.js";

describe("@stupefy/shared", () => {
  it("exposes default configuration constants", () => {
    expect(DEFAULT_CONFIG_VALUES.contentDir).toBe("content");
    expect(DEFAULT_CONFIG_VALUES.outputDir).toBe("dist");
    expect(DEFAULT_CONFIG_VALUES.assetsDir).toBe("assets");
    expect(DEFAULT_CONFIG_VALUES.theme).toBe("default");
    expect(DEFAULT_CONFIG_VALUES.postsPerPage).toBe(10);
  });
});
