
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        throw loginError;
      }

      router.replace("/");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Login gagal. Silakan coba kembali."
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
              "url('https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1400&q=90')",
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
              WELCOME BACK
            </span>
            <h1 className="mt-6 font-serif text-6xl leading-tight">
              Every cup has a story.
            </h1>
            <p className="mt-6 max-w-sm text-sm leading-8 text-white/70">
              Continue your coffee journey. Discover new places,
              explore coffee knowledge, and save your favorite
              coffee destinations.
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
            className="mb-12 inline-block text-sm text-[#897b6d] transition hover:text-[#b87945]"
          >
            ← Back to homepage
          </Link>

          <div className="mb-10">
            <span className="text-[10px] font-bold tracking-[4px] text-[#b87945]">
              YOUR COFFEE JOURNEY
            </span>

            <h2 className="mt-4 font-serif text-5xl font-normal tracking-tight text-[#38251c]">
              Welcome <em>back.</em>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#897b6d]">
              Sign in to continue exploring the world of coffee.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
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
                className="h-13 w-full border border-[#ded4c6] bg-[#fffdf8] px-4 text-sm text-[#38251c] outline-none transition placeholder:text-[#aaa095] focus:border-[#b87945]"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-xs font-semibold tracking-wide text-[#38251c]"
                >
                  PASSWORD
                </label>
              </div>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  className="h-13 w-full border border-[#ded4c6] bg-[#fffdf8] px-4 pr-20 text-sm text-[#38251c] outline-none transition placeholder:text-[#aaa095] focus:border-[#b87945]"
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

            {error && (
              <div
                role="alert"
                className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex h-13 w-full items-center justify-center bg-[#38251c] text-xs font-bold tracking-[2px] text-white transition hover:bg-[#68452f] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "SIGNING IN..." : "SIGN IN"}
            </button>
          </form>

          <div className="my-9 border-t border-[#e5dbce]" />

          <p className="text-center text-sm text-[#897b6d]">
            Don&apos;t have an account?{" "}
            <Link
              href="/auth/register"
              className="font-bold text-[#a16c43] hover:text-[#68452f]"
            >
              Create account
            </Link>
          </p>

          <p className="mt-12 text-center text-[10px] tracking-[2px] text-[#aaa095]">
            BREW TIME © 2026
          </p>
        </div>
      </section>
    </main>
  );
}
