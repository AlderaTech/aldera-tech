import { describe, expect, it } from "bun:test";
import {
  SEEDED_ACCOUNT_EMAILS,
  isSeededAccountEmail,
  requiresSeededPasswordChange,
} from "./seeded-accounts";

describe("Aturan rotasi password akun seeder", () => {
  it("mencakup tepat tiga akun admin dan tiga akun client", () => {
    expect(SEEDED_ACCOUNT_EMAILS).toHaveLength(6);
    expect(isSeededAccountEmail("GADING@gmail.com")).toBe(true);
    expect(isSeededAccountEmail("gading-client@gmail.com")).toBe(true);
    expect(isSeededAccountEmail("admin@aldera.tech")).toBe(false);
  });

  it("memaksa akun seeded dengan flag true atau session lama tanpa flag", () => {
    expect(requiresSeededPasswordChange("dery@gmail.com", true)).toBe(true);
    expect(requiresSeededPasswordChange("dery@gmail.com", undefined)).toBe(
      true
    );
    expect(requiresSeededPasswordChange("dery@gmail.com", false)).toBe(false);
    expect(requiresSeededPasswordChange("client@example.com", undefined)).toBe(
      false
    );
    expect(requiresSeededPasswordChange("client@example.com", true)).toBe(true);
  });
});
