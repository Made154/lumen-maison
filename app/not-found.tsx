import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-slate-900">Page introuvable</h1>
      <p className="mt-2 text-slate-600">Ce produit ou cette page n&apos;existe pas.</p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center rounded-full bg-blue-600 px-5 font-medium text-white hover:bg-blue-700"
      >
        Voir tous les produits
      </Link>
    </main>
  );
}
