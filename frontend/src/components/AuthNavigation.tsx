
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

type AuthUser = {
  name: string;
};

export default function AuthNavigation() {
  const router = useRouter();

  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [logoutError, setLogoutError] = useState("");

  useEffect(() => {
    let mounted = true;

    function updateUser(session: Session | null) {
      if (!mounted) return;

      if (!session?.user) {
        setUser(null);
        return;
      }

      setUser({
        name:
          session.user.user_metadata?.display_name?.trim() ||
          session.user.email?.split("@")[0] ||
          "Coffee Lover",
      });
    }

    async function initializeAuth() {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (!mounted) return;

        if (error) {
          console.error("Auth session error:", error);
          setUser(null);
        } else {
          updateUser(data.session);
        }
      } catch (error) {
        console.error("Auth initialization error:", error);

        if (mounted) {
          setUser(null);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      updateUser(session);
      setLoading(false);
      setLogoutError("");
    });

    initializeAuth();

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    setLoading(true);
    setLogoutError("");

    try {
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      setUser(null);
      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
      setLogoutError("Logout gagal. Silakan coba kembali.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="nav-cta" aria-live="polite">
        Loading...
      </div>
    );
  }

  return (
    <div className="auth-nav-actions">
      {user ? (
        <>
          <span className="auth-user-name">
            Hello, {user.name}
          </span>

          <button
            type="button"
            onClick={handleLogout}
            className="nav-cta auth-logout-button"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link href="/auth/login" className="auth-login-link">
            Sign In
          </Link>

          <Link href="/auth/register" className="nav-cta">
            Create Account
          </Link>
        </>
      )}

      {logoutError && (
        <span role="alert" className="auth-nav-error">
          {logoutError}
        </span>
      )}
    </div>
  );
}
