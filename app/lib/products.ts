import { cacheLife } from "next/cache";
import { productTranslations } from "./translations";

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  images: string[];
  category: string;
  brand?: string;
  rating: number;
  stock: number;
}

interface ProductsResponse {
  products: Product[];
}

const API_URL = "https://dummyjson.com/products";

/** Catégories de l'API vendues sur le site. */
const CATEGORIES = ["home-decoration", "furniture"];

/** Remplace le nom et la description par leur version française si elle existe. */
function translate(product: Product): Product {
  return { ...product, ...productTranslations[product.id] };
}

const priceFormatter = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

export function formatPrice(price: number): string {
  return priceFormatter.format(price);
}

export async function getProducts(category: string): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  const res = await fetch(`${API_URL}/category/${category}`);
  if (!res.ok) throw new Error("API indisponible");
  const data: ProductsResponse = await res.json();
  return data.products.map(translate);
}

/** Met en minuscules et retire les accents, pour que « deco » trouve « Décoration ». */
function normalize(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

/**
 * Recherche dans les produits de la boutique, en combinant :
 * - l'endpoint /products/search de l'API, qui cherche dans les textes d'origine (en anglais) ;
 * - un filtre local sur les noms traduits en français et les marques.
 * Les résultats de l'API hors des catégories de la boutique sont ignorés.
 */
export async function searchProducts(query: string): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const params = new URLSearchParams({ q: query.trim(), limit: "0" });
  const [apiRes, ...catalogues] = await Promise.all([
    fetch(`${API_URL}/search?${params}`),
    ...CATEGORIES.map(getProducts),
  ]);
  if (!apiRes.ok) throw new Error("API indisponible");
  const apiData: ProductsResponse = await apiRes.json();

  const fromApi = apiData.products.filter((p) => CATEGORIES.includes(p.category)).map(translate);
  const fromFrench = catalogues.flat().filter((p) => {
    const haystack = normalize(`${p.title} ${p.brand ?? ""}`);
    return words.every((w) => haystack.includes(w));
  });

  // Fusion sans doublons, en gardant l'ordre : correspondances françaises d'abord.
  const byId = new Map<number, Product>();
  for (const p of [...fromFrench, ...fromApi]) byId.set(p.id, byId.get(p.id) ?? p);
  return [...byId.values()];
}

/** Renvoie le produit, ou null s'il n'existe pas. */
export async function getProduct(id: string): Promise<Product | null> {
  "use cache";
  cacheLife("hours");
  if (!/^\d+$/.test(id)) return null;
  const res = await fetch(`${API_URL}/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("API indisponible");
  return translate(await res.json());
}
