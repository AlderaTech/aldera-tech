"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, ShieldCheck } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { logoutAction } from "@/lib/actions/auth";
import { AUTH_ROUTES } from "@/lib/routes";
import {
  changeMandatoryPasswordAction,
  type MandatoryPasswordChangeState,
} from "@/lib/actions/mandatory-password-change";

const initialState: MandatoryPasswordChangeState = { ok: false };

export function ForcePasswordChangeDialog({ nextPath }: { nextPath: string }) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    changeMandatoryPasswordAction,
    initialState
  );

  useEffect(() => {
    if (!state.ok) return;

    if (state.loginAgain) {
      toast.success(state.message ?? "Password diperbarui.");
      router.replace(AUTH_ROUTES.login);
      return;
    }

    toast.success(state.message ?? "Password diperbarui.");
    router.replace(nextPath);
    router.refresh();
  }, [state, nextPath, router]);

  return (
    <Dialog open onOpenChange={() => undefined}>
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-md"
        onEscapeKeyDown={(event) => event.preventDefault()}
        onPointerDownOutside={(event) => event.preventDefault()}
        onInteractOutside={(event) => event.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>Perbarui password untuk melanjutkan</DialogTitle>
          <DialogDescription>
            Demi keamanan, password awal akun harus diganti sebelum Anda dapat
            menggunakan dashboard.
          </DialogDescription>
        </DialogHeader>

        <form
          id="mandatory-password-change"
          action={formAction}
          aria-busy={isPending}
          className="space-y-4"
        >
          <div className="space-y-2">
            <Label htmlFor="new-password">Password baru</Label>
            <Input
              id="new-password"
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="Minimal 8 karakter"
              minLength={8}
              maxLength={100}
              required
              aria-invalid={Boolean(state.errors?.password)}
              aria-describedby={
                state.errors?.password ? "new-password-error" : undefined
              }
            />
            {state.errors?.password && (
              <p
                id="new-password-error"
                role="alert"
                className="text-sm text-destructive"
              >
                {state.errors.password}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm-password">Konfirmasi password baru</Label>
            <Input
              id="confirm-password"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              placeholder="Ketik ulang password baru"
              minLength={8}
              maxLength={100}
              required
              aria-invalid={Boolean(state.errors?.confirmPassword)}
              aria-describedby={
                state.errors?.confirmPassword
                  ? "confirm-password-error"
                  : undefined
              }
            />
            {state.errors?.confirmPassword && (
              <p
                id="confirm-password-error"
                role="alert"
                className="text-sm text-destructive"
              >
                {state.errors.confirmPassword}
              </p>
            )}
          </div>

          {state.message && !state.errors && (
            <p role="alert" className="text-sm text-destructive">
              {state.message}
            </p>
          )}
        </form>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Button
            form="mandatory-password-change"
            type="submit"
            disabled={isPending}
            className="w-full justify-center bg-[#245FE5] text-white hover:bg-[#174DC7]"
          >
            {isPending ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Menyimpan...
              </>
            ) : (
              <>
                <ShieldCheck className="size-4" /> Simpan password
              </>
            )}
          </Button>
          <form action={logoutAction} className="w-full">
            <Button
              type="submit"
              variant="outline"
              className="w-full justify-center"
            >
              Keluar
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
