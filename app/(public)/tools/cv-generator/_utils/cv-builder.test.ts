import { describe, expect, it } from "bun:test";
import {
  buildCvFilename,
  parseBulletLines,
  parseSkillList,
} from "./cv-builder";

describe("cv-builder utilities", () => {
  it("parses comma/newline separated skills cleanly", () => {
    expect(
      parseSkillList("TypeScript, React; Next.js\n PostgreSQL , ")
    ).toEqual(["TypeScript", "React", "Next.js", "PostgreSQL"]);
  });

  it("strips bullet prefixes and empty lines from highlights", () => {
    expect(
      parseBulletLines("- Naikkan konversi 20%\n• Kurangi bug\n\n* Migrasi DB")
    ).toEqual(["Naikkan konversi 20%", "Kurangi bug", "Migrasi DB"]);
  });

  it("builds safe PDF filenames from candidate name", () => {
    expect(buildCvFilename("Raka Pratama S.Kom")).toBe(
      "cv-raka-pratama-s-kom.pdf"
    );
    expect(buildCvFilename("   ")).toBe("cv-profesional.pdf");
  });
});
