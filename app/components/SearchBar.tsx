import Form from "next/form";

export default function SearchBar({
  className = "",
  onSubmit,
}: {
  className?: string;
  onSubmit?: () => void;
}) {
  return (
    <Form action="/recherche" onSubmit={onSubmit} role="search" className={`relative ${className}`}>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      >
        <circle cx="11" cy="11" r="7" />
        <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
      </svg>
      <input
        type="search"
        name="q"
        required
        placeholder="Rechercher un produit…"
        aria-label="Rechercher un produit"
        className="h-11 w-full rounded-full bg-white pl-9 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-300"
      />
    </Form>
  );
}
