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

const { LoginExperience } = await import("./_components/login-experience");

describe("/login page", () => {
  it(
    "renders the actual route with metadata and preserves missing/auth boundaries",
    () => verifyPageContract("./app/(auth)/login/page.tsx", undefined, {}),
    20000
  );

  it("omits Kembali ke Beranda, uses centered form panel, and renders plain logo", () => {
    const html = renderToStaticMarkup(
      <LoginExperience>
        <form />
      </LoginExperience>
    );
    expect(html).not.toContain("Kembali ke Beranda");
    expect(html).not.toContain("bg-white ring-1");
    expect(html).toContain('data-auth-panel="centered"');
    expect(html).toContain("Masuk ke akun Anda");
  });
});
