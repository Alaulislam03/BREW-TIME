
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (name.trim().length < 2) {
      setError("Nama harus terdiri dari minimal 2 karakter.");
      return;
    }

    if (password.length < 6) {
      setError("Password minimal terdiri dari 6 karakter.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Konfirmasi password tidak cocok.");
      return;
    }

    setLoading(true);

    try {
      const { data, error: registerError } =
        await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              display_name: name.trim(),
            },
          },
        });

      if (registerError) {
        throw registerError;
      }

      if (data.session) {
        router.replace("/");
        router.refresh();
        return;
      }

      setSuccess(
        "Registration successful! Please check your email to confirm your account before signing in."
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Registration gagal. Silakan coba kembali."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-[#f8f5ef]">
      <section className="relative hidden lg:block min-h-screen bg-[#38251c]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1400&q=90')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#21150f]/90 via-[#21150f]/35 to-[#21150f]/30" />

        <div className="relative z-10 flex h-full flex-col justify-between p-14 text-white">
          <Link href="/" className="text-xl font-bold tracking-[3px]">
            BREW TIME
            <span className="mt-1 block text-[9px] font-normal tracking-[4px] text-white/60">
              YOUR COFFEE COMPANION
            </span>
          </Link>

          <div className="max-w-lg pb-10">
            <span className="text-[10px] tracking-[4px] text-[#d5a477]">
              START YOUR JOURNEY
            </span>

            <h1 className="mt-6 font-serif text-6xl leading-tight">
              Discover your next favorite cup.
            </h1>

            <p className="mt-6 max-w-sm text-sm leading-8 text-white/70">
              Create your account and become part of a
              journey filled with coffee discoveries,
              knowledge, and memorable places.
            </p>
          </div>

          <p className="text-[10px] tracking-[2px] text-white/50">
            GOOD COFFEE. GOOD MOMENTS.
          </p>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="mb-10 inline-block text-sm text-[#897b6d] transition hover:text-[#b87945]"
          >
            ← Back to homepage
          </Link>

          <div className="mb-8">
            <span className="text-[10px] font-bold tracking-[4px] text-[#b87945]">
              JOIN BREW TIME
            </span>

            <h2 className="mt-4 font-serif text-5xl font-normal tracking-tight text-[#38251c]">
              Create <em>account.</em>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#897b6d]">
              Start exploring the world of coffee with us.
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-xs font-semibold tracking-wide text-[#38251c]"
              >
                FULL NAME
              </label>

              <input
                id="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your full name"
                className="h-12 w-full border border-[#ded4c6] bg-[#fffdf8] px-4 text-sm text-[#38251c] outline-none transition placeholder:text-[#aaa095] focus:border-[#b87945]"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-xs font-semibold tracking-wide text-[#38251c]"
              >
                EMAIL ADDRESS
              </label>

              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="h-12 w-full border border-[#ded4c6] bg-[#fffdf8] px-4 text-sm text-[#38251c] outline-none transition placeholder:text-[#aaa095] focus:border-[#b87945]"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-xs font-semibold tracking-wide text-[#38251c]"
              >
                PASSWORD
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Minimum 6 characters"
                  className="h-12 w-full border border-[#ded4c6] bg-[#fffdf8] px-4 pr-20 text-sm text-[#38251c] outline-none transition placeholder:text-[#aaa095] focus:border-[#b87945]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-4 text-xs font-semibold text-[#a16c43]"
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-xs font-semibold tracking-wide text-[#38251c]"
              >
                CONFIRM PASSWORD
              </label>

              <input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                placeholder="Re-enter your password"
                className="h-12 w-full border border-[#ded4c6] bg-[#fffdf8] px-4 text-sm text-[#38251c] outline-none transition placeholder:text-[#aaa095] focus:border-[#b87945]"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {success && (
              <div
                role="status"
                className="border border-green-200 bg-green-50 px-4 py-3 text-sm leading-6 text-green-800"
              >
                {success}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex h-13 w-full items-center justify-center bg-[#38251c] text-xs font-bold tracking-[2px] text-white transition hover:bg-[#68452f] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
            </button>
          </form>

          <div className="my-7 border-t border-[#e5dbce]" />

          <p className="text-center text-sm text-[#897b6d]">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="font-bold text-[#a16c43] hover:text-[#68452f]"
            >
              Sign in
            </Link>
          </p>

          <p className="mt-10 text-center text-[10px] tracking-[2px] text-[#aaa095]">
            BREW TIME © 2026
          </p>
        </div>
      </section>
    </main>
  );
}
