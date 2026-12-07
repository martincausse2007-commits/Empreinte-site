"use client";

// Porte d'entrée de l'application installée sur le téléphone : chacun arrive au bon endroit.
// Gérant → planning ; salarié → son espace ; pas connecté → connexion.

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/store";
import { isCloudConfigured } from "@/lib/supabase/config";
import { Logo } from "@/components/Logo";

export default function AppEntry() {
  const router = useRouter();
  const { ready, mode, needsSetup, isEmployee, establishments } = useApp();
  useEffect(() => {
    if (!ready || mode === "loading") return;
    if (mode === "demo") router.replace(isCloudConfigured ? "/connexion" : "/planning");
    else if (establishments.length) router.replace("/planning");
    else if (isEmployee) router.replace("/moi");
    else if (needsSetup) router.replace("/configuration");
    else router.replace("/planning");
  }, [ready, mode, needsSetup, isEmployee, establishments.length, router]);
  return (
    <div className="flex min-h-dvh items-center justify-center bg-page">
      <Logo />
    </div>
  );
}
