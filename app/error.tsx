"use client"; // Les error boundaries sont forcément des composants client.

import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-slate-900">Impossible de charger les produits</h1>
      <p className="mt-2 text-slate-600">
        Le catalogue est momentanément indisponible. Réessayez dans quelques instants.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="min-h-11 rounded-full bg-blue-600 px-5 font-medium text-white hover:bg-blue-700"
        >
          Réessayer
        </button>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-full border border-slate-300 px-5 font-medium text-slate-700 hover:bg-slate-50"
        >
          Retour à l&apos;accueil
        </Link>
      </div>
    </main>
  );
}
