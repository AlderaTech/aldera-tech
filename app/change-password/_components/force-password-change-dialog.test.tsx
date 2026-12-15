import { describe, expect, it, mock } from "bun:test";
import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

mock.module("next/navigation", () => ({
  useRouter: () => ({ replace: mock(), refresh: mock() }),
}));
mock.module("sonner", () => ({ toast: { success: mock(), error: mock() } }));
const passthrough = ({ children }: { children: ReactNode }) =>
  createElement("div", {}, children);
mock.module("@/components/ui/dialog", () => ({
  Dialog: passthrough,
  DialogContent: ({
    children,
    showCloseButton,
  }: {
    children: ReactNode;
    showCloseButton?: boolean;
  }) =>
    createElement(
      "section",
      { "data-show-close-button": String(showCloseButton) },
      children
    ),
  DialogDescription: passthrough,
  DialogFooter: passthrough,
  DialogHeader: passthrough,
  DialogTitle: passthrough,
}));
mock.module("@/lib/actions/auth", () => ({ logoutAction: mock() }));
mock.module("@/lib/actions/mandatory-password-change", () => ({
  changeMandatoryPasswordAction: mock(),
}));

const { ForcePasswordChangeDialog } =
  await import("./force-password-change-dialog");

describe("Dialog ganti password wajib", () => {
  it("menampilkan formulir wajib dan menyediakan pilihan keluar", () => {
    const html = renderToStaticMarkup(
      <ForcePasswordChangeDialog nextPath="/dashboard" />
    );

    expect(html).toContain("Perbarui password untuk melanjutkan");
    expect(html).toContain('name="password"');
    expect(html).toContain('name="confirmPassword"');
    expect(html).toContain("Simpan password");
    expect(html).toContain("Keluar");
    expect(html).toContain('data-show-close-button="false"');
  });
});
