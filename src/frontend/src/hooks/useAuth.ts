import { createActor } from "@/backend";
import type { AdminUser } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "skiltrix_admin_auth";

function loadUser(): AdminUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminUser;
    if (parsed?.email && parsed?.token) return parsed;
    return null;
  } catch {
    return null;
  }
}

export function useAuth() {
  const [user, setUser] = useState<AdminUser | null>(loadUser);
  const [isLoading, setIsLoading] = useState(true);
  const { actor } = useActor(createActor);

  const login = useCallback((email: string, token: string) => {
    const u: AdminUser = { email, token };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    setUser(u);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setUser(loadUser());
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const stored = loadUser();
    if (!stored) {
      setIsLoading(false);
      return;
    }
    if (!actor) {
      setIsLoading(false);
      return;
    }
    actor
      .adminValidateToken(stored.token)
      .then((res) => {
        if (cancelled) return;
        if (res.__kind__ === "ok") {
          setUser(stored);
        } else {
          localStorage.removeItem(STORAGE_KEY);
          setUser(null);
        }
      })
      .catch(() => {
        if (cancelled) return;
        localStorage.removeItem(STORAGE_KEY);
        setUser(null);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [actor]);

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    setIsLoading,
    login,
    logout,
    token: user?.token ?? null,
  };
}
