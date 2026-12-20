import { getProducts, type Product } from "@/app/lib/products";
import ProductGrid from "@/app/components/ProductGrid";

function Section({
  id,
  title,
  products,
  eager = false,
}: {
  id: string;
  title: string;
  products: Product[];
  eager?: boolean;
}) {
  return (
    <section id={id} className="scroll-mt-36 md:scroll-mt-20">
      <h2 className="mb-4 text-xl font-bold sm:mb-6 sm:text-2xl text-slate-900">{title}</h2>
      <ProductGrid products={products} eager={eager} />
    </section>
  );
}

export default async function Home() {
  const [deco, meubles] = await Promise.all([
    getProducts("home-decoration"),
    getProducts("furniture"),
  ]);

  return (
    <main className="mx-auto w-full max-w-6xl space-y-10 px-4 py-6 sm:space-y-16 sm:py-10">
      <Section id="decoration" title="Décoration" products={deco} eager />
      <Section id="meubles" title="Meubles" products={meubles} />
    </main>
  );
}
