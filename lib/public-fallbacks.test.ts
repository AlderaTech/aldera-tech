import { expect, it } from "bun:test";
import { resolveCaseStudyImage } from "./public-fallbacks";

it("resolves local thumbnails for Vector and Medisna case studies", () => {
  expect(resolveCaseStudyImage("vector-pemantauan-sawah", null)).toBe(
    "/images/portfolio/vector-agriculture.webp"
  );
  expect(
    resolveCaseStudyImage("medisna-aplikasi-manajemen-kesehatan", null)
  ).toBe("/images/portfolio/medisna-mobile-health.webp");
});
