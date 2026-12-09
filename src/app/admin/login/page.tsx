"use client";

import { useActionState } from "react";
import Link from "next/link";
import { adminSignInAction } from "@/app/actions/admin";

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(adminSignInAction, null);

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-border-light bg-alabaster p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">
          RoamAfrica Staff Portal
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-savannah">
          Admin Sign In
        </h1>
        <p className="mt-2 text-sm text-slate-warm">
          Sign in with your Supabase admin credentials to manage destinations,
          packages, bookings, and articles.
        </p>

        <form action={formAction} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink">Email</label>
            <input
              name="email"
              type="email"
              required
              placeholder="admin@roamafrica.com"
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">
              Password
            </label>
            <input
              name="password"
              type="password"
              required
              className="mt-1.5 w-full rounded-xl border border-border-light bg-ivory px-4 py-3 text-sm text-ink focus:border-savannah focus:outline-none"
            />
          </div>

          {state?.error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-xs text-red-700">
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-full bg-savannah px-6 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-canopy disabled:opacity-60"
          >
            {pending ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs font-medium text-slate-warm hover:text-savannah">
            Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
