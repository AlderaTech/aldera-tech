import NextAuth, { type DefaultSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  consumeLoginAttempt,
  clearLoginAttempts,
} from "@/lib/login-rate-limit";
import type { Role } from "@prisma/client";
import { canSignInAccount, refreshSessionToken } from "@/lib/auth-session";
import {
  getPrimaryRole,
  isStaff,
  setAuthHandler,
  type ExplicitSession,
} from "@/lib/permissions";
import { AUTH_ROUTES } from "@/lib/routes";

/**
 * Extend the session type with our custom fields (roles, role, id).
 */
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: Role;
      roles: Role[];
      mustChangePassword: boolean;
    } & DefaultSession["user"];
  }

  interface User {
    role: Role;
    roles: Role[];
    securityVersion?: number;
    mustChangePassword?: boolean;
  }
}

import authConfig from "./auth.config";

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, request) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const { email, password } = parsed.data;
        try {
          const ip = request.headers.get("x-real-ip")?.slice(0, 64) ?? null;
          if (!(await consumeLoginAttempt(email, ip))) return null;
        } catch {
          console.error("Login temporarily unavailable.");
          return null;
        }
        const user = await prisma.user.findUnique({
          where: { email: email.toLowerCase() },
          select: {
            id: true,
            email: true,
            name: true,
            password: true,
            roles: true,
            avatar: true,
            isActive: true,
            phoneVerified: true,
            invitedAt: true,
            securityVersion: true,
            mustChangePassword: true,
          },
        });

        if (!user || !canSignInAccount(user)) return null;

        const ok = await bcrypt.compare(password, user.password);
        if (!ok) return null;
        await clearLoginAttempts(email);

        const primaryRole = getPrimaryRole(user.roles);

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: primaryRole,
          roles: user.roles,
          image: user.avatar ?? null,
          securityVersion: user.securityVersion,
          mustChangePassword: user.mustChangePassword,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      const appToken = token as typeof token & {
        id: string;
        role: Role;
        roles: Role[];
        mustChangePassword: boolean;
      };
      if (user) {
        appToken.id = user.id as string;
        appToken.roles = user.roles ?? ["CLIENT"];
        appToken.role = user.role ?? getPrimaryRole(appToken.roles);
        appToken.securityVersion = user.securityVersion ?? 0;
        appToken.mustChangePassword = user.mustChangePassword ?? false;
        return appToken;
      }
      return refreshSessionToken(appToken);
    },
    async session({ session, token }) {
      const appToken = token as typeof token & {
        id?: string;
        role?: Role;
        roles?: Role[];
        mustChangePassword?: boolean;
      };
      if (token && session.user) {
        session.user.id = appToken.id ?? "";
        session.user.roles = appToken.roles ?? ["CLIENT"];
        session.user.role = appToken.role ?? getPrimaryRole(session.user.roles);
        session.user.mustChangePassword = appToken.mustChangePassword ?? false;
      }
      return session;
    },
    authorized({ auth, request }) {
      const isLoggedIn = !!auth?.user;
      const roles =
        auth?.user?.roles ?? (auth?.user?.role ? [auth.user.role] : []);
      const { pathname } = request.nextUrl;

      const isDashboard = pathname.startsWith("/dashboard");
      const isAdminRoute = pathname.startsWith("/admin");
      const isAuthRoute =
        pathname.startsWith("/login") || pathname.startsWith("/register");

      if (
        auth?.user?.mustChangePassword &&
        pathname !== AUTH_ROUTES.forcePasswordChange &&
        pathname !== AUTH_ROUTES.forgotPassword &&
        !pathname.startsWith("/reset-password") &&
        !pathname.startsWith("/api/auth")
      ) {
        if (pathname.startsWith("/api/")) {
          return Response.json(
            { error: "Password harus diganti sebelum menggunakan aplikasi." },
            { status: 403 }
          );
        }
        const destination = new URL(
          AUTH_ROUTES.forcePasswordChange,
          request.nextUrl
        );
        destination.searchParams.set(
          "callbackUrl",
          `${pathname}${request.nextUrl.search}`
        );
        return Response.redirect(destination);
      }

      const userIsStaff = isStaff(roles);

      if (isAdminRoute) {
        if (!isLoggedIn) return false;
        return userIsStaff;
      }
      if (isDashboard) return isLoggedIn;
      if (isAuthRoute && isLoggedIn) {
        const target = userIsStaff ? "/admin" : "/dashboard";
        return Response.redirect(new URL(target, request.nextUrl));
      }
      return true;
    },
  },
  trustHost: true,
});

setAuthHandler(auth as unknown as () => Promise<ExplicitSession>);
