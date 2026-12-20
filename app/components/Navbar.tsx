"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SearchBar from "@/app/components/SearchBar";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/#decoration", label: "Décoration" },
  { href: "/#meubles", label: "Meubles" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // La touche Échap ferme le menu mobile.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-10 bg-blue-600 text-white shadow-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 md:py-4">
        <Link href="/" onClick={close} className="text-xl font-bold tracking-tight">
          Lumen Maison
        </Link>

        {/* Recherche sur ordinateur */}
        <SearchBar className="mx-6 hidden max-w-xs flex-1 md:block" />

        {/* Liens sur ordinateur */}
        <ul className="hidden gap-6 text-sm font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-white underline-offset-4 hover:underline">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Bouton menu sur téléphone */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="rounded-md p-2.5 hover:bg-blue-700 md:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2}>
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Recherche sur téléphone */}
      <div className="px-4 pb-3 md:hidden">
        <SearchBar onSubmit={close} />
      </div>

      {/* Menu déroulant sur téléphone */}
      <div
        id="menu-mobile"
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 md:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <ul className="min-h-0 bg-white text-slate-700">
          {links.map((l) => (
            <li key={l.href} className="border-b border-slate-100 last:border-0">
              <Link
                href={l.href}
                onClick={close}
                tabIndex={open ? 0 : -1}
                className="block px-4 py-3 font-medium hover:bg-blue-50 hover:text-blue-600"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
