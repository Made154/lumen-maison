import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, getProduct, getProducts } from "@/app/lib/products";
import ProductGrid from "@/app/components/ProductGrid";

export default async function ProductPage({ params }: PageProps<"/produits/[id]">) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();
  const similar = (await getProducts(product.category)).filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <Link href="/" className="inline-flex min-h-11 items-center text-sm text-slate-600 hover:text-blue-600">
        ← Retour aux produits
      </Link>

      <div className="mt-4 grid gap-8 md:grid-cols-2 md:gap-10">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[0] ?? product.thumbnail}
            alt={product.title}
            width={600}
            height={600}
            className="aspect-square w-full rounded-xl bg-slate-100 object-cover"
          />
          {product.images.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-2">
              {product.images.slice(1, 5).map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={src}
                  alt=""
                  width={150}
                  height={150}
                  loading="lazy"
                  className="aspect-square rounded-lg bg-slate-100 object-cover"
                />
              ))}
            </div>
          )}
        </div>

        <div>
          {product.brand && (
            <p className="text-sm uppercase tracking-wide text-slate-500">{product.brand}</p>
          )}
          <h1 className="mt-1 text-2xl font-bold sm:text-3xl text-slate-900">{product.title}</h1>
          <p className="mt-4 text-2xl font-semibold text-blue-600">
            {formatPrice(product.price)}
          </p>
          <p className="mt-2 text-sm text-slate-500">
            ★ {product.rating.toFixed(1)} · {product.stock > 0 ? `${product.stock} en stock` : "Rupture de stock"}
          </p>

          <h2 className="mt-8 text-lg font-semibold text-slate-900">Description</h2>
          <p className="mt-2 leading-relaxed text-slate-700">{product.description}</p>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-xl font-bold text-slate-900">Dans la même catégorie</h2>
          <ProductGrid products={similar} />
        </section>
      )}
    </main>
  );
}
