import type { Product } from "@/app/lib/products";
import ProductCard from "@/app/components/ProductCard";

/** Grille de produits : 2 colonnes sur téléphone, 3 sur tablette, 4 sur ordinateur. */
export default function ProductGrid({
  products,
  eager = false,
}: {
  products: Product[];
  /** Charge tout de suite les 4 premières images (grille visible dès l'ouverture de la page). */
  eager?: boolean;
}) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
      {products.map((p, i) => (
        <li key={p.id}>
          <ProductCard product={p} eager={eager && i < 4} />
        </li>
      ))}
    </ul>
  );
}
