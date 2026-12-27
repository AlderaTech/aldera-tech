import { describe, expect, it, mock } from "bun:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { verifyPageContract } from "@/app/_test-utils/page-contract";

mock.module("next/image", () => ({
  default: ({
    src,
    alt = "",
    className,
  }: {
    src: string | { src: string };
    alt?: string;
    className?: string;
  }) =>
    React.createElement("img", {
      src: typeof src === "string" ? src : src.src,
      alt,
      className,
    }),
}));

const { RegisterExperience } =
  await import("./_components/register-experience");

describe("/register page", () => {
  it(
    "renders the actual route with metadata and preserves missing/auth boundaries",
    () => verifyPageContract("./app/(auth)/register/page.tsx", undefined, {}),
    20000
  );

  it("omits Kembali ke Beranda, uses centered form panel, and renders plain logo", () => {
    const html = renderToStaticMarkup(
      <RegisterExperience>
        <form />
      </RegisterExperience>
    );
    expect(html).not.toContain("Kembali ke Beranda");
    expect(html).not.toContain("bg-white ring-1");
    expect(html).toContain('data-auth-panel="centered"');
    expect(html).toContain("Buat akun Aldera Tech");
  });
});
