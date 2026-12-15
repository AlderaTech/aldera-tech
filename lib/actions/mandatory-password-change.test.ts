import { beforeEach, describe, expect, it, mock } from "bun:test";
import bcrypt from "bcryptjs";

const mockAuth = mock();
const mockSignIn = mock();
const mockSignOut = mock();

mock.module("@/auth", () => ({
  auth: mockAuth,
  signIn: mockSignIn,
  signOut: mockSignOut,
}));

import { getTestPrisma } from "@/lib/test-prisma";
const prisma = getTestPrisma();
mock.module("@/lib/prisma", () => ({ prisma, default: prisma }));

const { changeMandatoryPasswordAction } =
  await import("./mandatory-password-change");

describe("Aksi ganti password wajib akun seeder", () => {
  beforeEach(() => {
    mockAuth.mockReset();
    mockSignIn.mockReset();
    mockSignOut.mockReset();
  });

  async function createSeededUser() {
    return prisma.user.create({
      data: {
        email: `mandatory-${crypto.randomUUID()}@aldera.test`,
        name: "Seeded Test User",
        password: await bcrypt.hash("password", 4),
        roles: ["CLIENT"],
        mustChangePassword: true,
      },
    });
  }

  function makeForm(password: string, confirmPassword = password) {
    const formData = new FormData();
    formData.set("password", password);
    formData.set("confirmPassword", confirmPassword);
    return formData;
  }

  it("menolak request tanpa session", async () => {
    mockAuth.mockResolvedValueOnce(null);

    const result = await changeMandatoryPasswordAction(
      { ok: false },
      makeForm("NewStrongPassword123!")
    );

    expect(result.ok).toBe(false);
    expect(result.message).toContain("Sesi login");
  });

  it("menolak password yang sama atau konfirmasi yang berbeda", async () => {
    const user = await createSeededUser();
    mockAuth.mockResolvedValue({ user: { id: user.id } });

    const samePassword = await changeMandatoryPasswordAction(
      { ok: false },
      makeForm("password")
    );
    expect(samePassword.ok).toBe(false);
    expect(samePassword.message).toContain("berbeda");

    const mismatch = await changeMandatoryPasswordAction(
      { ok: false },
      makeForm("NewStrongPassword123!", "DifferentPassword123!")
    );
    expect(mismatch.ok).toBe(false);
    expect(mismatch.errors?.confirmPassword).toBeDefined();

    const unchanged = await prisma.user.findUnique({ where: { id: user.id } });
    expect(unchanged?.mustChangePassword).toBe(true);
    expect(unchanged?.securityVersion).toBe(0);
    expect(mockSignIn).not.toHaveBeenCalled();
  });

  it("menyimpan hash, menghapus flag, mencabut session lama, lalu login ulang", async () => {
    const user = await createSeededUser();
    mockAuth.mockResolvedValue({ user: { id: user.id } });
    mockSignIn.mockResolvedValueOnce(undefined);

    const result = await changeMandatoryPasswordAction(
      { ok: false },
      makeForm("NewStrongPassword123!")
    );

    expect(result.ok).toBe(true);
    expect(result.loginAgain).toBeUndefined();
    expect(mockSignIn).toHaveBeenCalledWith(
      "credentials",
      expect.objectContaining({
        email: user.email,
        password: "NewStrongPassword123!",
        redirect: false,
      })
    );

    const updated = await prisma.user.findUnique({ where: { id: user.id } });
    expect(updated?.mustChangePassword).toBe(false);
    expect(updated?.securityVersion).toBe(1);
    expect(
      await bcrypt.compare("NewStrongPassword123!", updated!.password)
    ).toBe(true);
  });
});
