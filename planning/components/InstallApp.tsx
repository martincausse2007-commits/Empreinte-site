"use client";

// « Installer l'application » : Quinzo sur l'écran d'accueil du téléphone, sans passer
// par l'App Store ni Google Play (gratuit, mises à jour automatiques).

import { useEffect, useState } from "react";
import { CheckCircle2, Download, MoreVertical, Share, SquarePlus, Smartphone } from "lucide-react";
import { Button, Card } from "./ui";

type Prompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export function InstallApp() {
  const [env, setEnv] = useState<{ ios: boolean; android: boolean; installed: boolean; embedded: boolean } | null>(null);
  const [prompt, setPrompt] = useState<Prompt | null>(null);

  useEffect(() => {
    const ua = navigator.userAgent;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- détection de l'appareil au chargement
    setEnv({
      ios: /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1),
      android: /android/i.test(ua),
      installed: window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true,
      embedded: window.top !== window.self, // démo affichée dans une autre page
    });
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPrompt(e as Prompt);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    if ("serviceWorker" in navigator && window.top === window.self) void navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch(() => undefined);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  if (!env) return null;
  return (
    <Card className="mb-4 p-5">
      <h2 className="mb-1 flex items-center gap-2 font-semibold">
        <Smartphone size={18} className="text-slate-500" /> Quinzo sur votre téléphone
      </h2>
      {env.installed ? (
        <p className="flex items-center gap-2 text-sm text-emerald-800">
          <CheckCircle2 size={16} /> L&apos;application est installée sur cet appareil.
        </p>
      ) : (
        <>
          <p className="mb-3 text-sm text-slate-600">Une icône sur l&apos;écran d&apos;accueil, qui s&apos;ouvre en plein écran comme une appli. Gratuit, sans App Store, toujours à jour.</p>
          {env.embedded && (
            <p className="mb-3 rounded-lg bg-amber-50 px-3 py-2 text-[13px] text-amber-900">
              Ici, vous êtes dans l&apos;aperçu de la démo : ouvrez d&apos;abord le lien de la démo dans Safari (iPhone) ou Chrome (Android), puis suivez les étapes. Une fois le site en ligne, faites-le depuis son adresse.
            </p>
          )}
          {prompt ? (
            <Button
              variant="primary"
              onClick={async () => {
                await prompt.prompt();
                setPrompt(null);
              }}
            >
              <Download size={16} /> Installer l&apos;application
            </Button>
          ) : env.ios ? (
            <ol className="space-y-2 text-sm">
              <Step n={1}>
                Ouvrez cette page dans <b>Safari</b> (pas dans une autre appli : si le lien s&apos;ouvre ailleurs, copiez-le et collez-le dans Safari).
              </Step>
              <Step n={2}>
                Touchez <Share size={15} className="inline align-[-3px]" /> <b>Partager</b>. Sur les iPhone récents, il est dans le menu <b>•••</b> en bas à droite.
              </Step>
              <Step n={3}>
                Faites défiler la liste vers le bas et choisissez <SquarePlus size={15} className="inline align-[-3px]" /> <b>« Sur l&apos;écran d&apos;accueil »</b> (ou « Ajouter à l&apos;écran d&apos;accueil »), puis <b>Ajouter</b>.
              </Step>
            </ol>
          ) : (
            <ol className="space-y-2 text-sm">
              <Step n={1}>
                Dans <b>Chrome</b>, touchez <MoreVertical size={15} className="inline align-[-3px]" /> (en haut à droite).
              </Step>
              <Step n={2}>
                Choisissez <b>« Installer l&apos;application »</b> ou <b>« Ajouter à l&apos;écran d&apos;accueil »</b>.
              </Step>
              <Step n={3}>Ouvrez Quinzo depuis la nouvelle icône.</Step>
            </ol>
          )}
        </>
      )}
    </Card>
  );
}

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">{n}</span>
      <span className="pt-0.5">{children}</span>
    </li>
  );
}
