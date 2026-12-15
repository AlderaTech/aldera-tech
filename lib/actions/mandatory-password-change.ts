"use server";

import bcrypt from "bcryptjs";
import { auth, signIn, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";
import { mandatoryPasswordChangeSchema } from "@/lib/validations/auth";

export type MandatoryPasswordChangeState = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
  loginAgain?: boolean;
};

export async function changeMandatoryPasswordAction(
  _: MandatoryPasswordChangeState,
  formData: FormData
): Promise<MandatoryPasswordChangeState> {
  const parsed = mandatoryPasswordChangeSchema.safeParse({
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      if (issue.path[0]) errors[issue.path[0] as string] = issue.message;
    }
    return {
      ok: false,
      message: "Periksa kembali password baru Anda.",
      errors,
    };
  }

  const session = await auth();
  if (!session?.user?.id) {
    return {
      ok: false,
      message: "Sesi login tidak ditemukan. Silakan masuk lagi.",
    };
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      email: true,
      password: true,
      isActive: true,
      mustChangePassword: true,
      securityVersion: true,
    },
  });
  if (!user?.isActive || !user.mustChangePassword) {
    return {
      ok: false,
      message:
        "Permintaan perubahan password tidak lagi berlaku. Silakan masuk lagi.",
    };
  }

  if (await bcrypt.compare(parsed.data.password, user.password)) {
    return {
      ok: false,
      message: "Password baru harus berbeda dari password saat ini.",
      errors: {
        password: "Gunakan password yang berbeda dari password saat ini.",
      },
    };
  }

  const password = await bcrypt.hash(parsed.data.password, 10);
  const changed = await prisma.user.updateMany({
    where: {
      id: user.id,
      isActive: true,
      mustChangePassword: true,
      securityVersion: user.securityVersion,
    },
    data: {
      password,
      mustChangePassword: false,
      securityVersion: { increment: 1 },
    },
  });
  if (!changed.count) {
    return {
      ok: false,
      message: "Status akun berubah. Silakan muat ulang dan masuk lagi.",
    };
  }

  try {
    await signIn("credentials", {
      email: user.email,
      password: parsed.data.password,
      redirect: false,
    });
    return { ok: true, message: "Password berhasil diperbarui." };
  } catch (error) {
    console.error("Password changed, but session renewal failed.", error);
    try {
      await signOut({ redirect: false });
    } catch (signOutError) {
      console.error(
        "Could not clear the previous password-change session.",
        signOutError
      );
    }
    return {
      ok: true,
      loginAgain: true,
      message:
        "Password berhasil diperbarui. Silakan login kembali dengan password baru.",
    };
  }
}
