import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { searchProducts } from "@/app/lib/products";
import ProductGrid from "@/app/components/ProductGrid";

export const metadata: Metadata = {
  title: "Recherche — Lumen Maison",
};

export default function SearchPage(props: PageProps<"/recherche">) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <Suspense fallback={<p className="text-slate-500">Recherche en cours…</p>}>
        <Results searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}

async function Results({ searchParams }: Pick<PageProps<"/recherche">, "searchParams">) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";

  if (!query) {
    return <p className="text-slate-600">Tapez un mot dans la barre de recherche pour trouver un produit.</p>;
  }

  const results = await searchProducts(query);

  return (
    <section>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">
        Résultats pour « {query} »
        <span className="ml-2 text-base font-normal text-slate-500">
          ({results.length} produit{results.length > 1 ? "s" : ""})
        </span>
      </h1>

      {results.length === 0 ? (
        <p className="text-slate-600">
          Aucun produit ne correspond.{" "}
          <Link href="/" className="text-blue-600 hover:underline">
            Voir tous les produits
          </Link>
        </p>
      ) : (
        <ProductGrid products={results} eager />
      )}
    </section>
  );
}
