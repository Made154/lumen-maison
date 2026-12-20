import Link from "next/link";
import { formatPrice, type Product } from "@/app/lib/products";

export default function ProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  return (
    <Link
      href={`/produits/${product.id}`}
      title={product.title}
      className="group flex h-full flex-col overflow-hidden rounded-lg border sm:rounded-xl border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Image toujours carrée, quel que soit le format d'origine */}
      <div className="aspect-square w-full shrink-0 overflow-hidden bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.thumbnail}
          alt={product.title}
          width={300}
          height={300}
          loading={eager ? "eager" : "lazy"}
          className="h-full w-full object-cover transition group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        {/* Titre toujours sur 2 lignes : coupé avec « … » s'il est plus long */}
        <h3 className="line-clamp-2 min-h-10 text-sm leading-5 font-semibold text-slate-900 sm:min-h-12 sm:text-base sm:leading-6">
          {product.title}
        </h3>
        <p className="mt-auto pt-1 text-sm text-blue-600 sm:pt-2 sm:text-base">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}
