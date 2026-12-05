/**
 * Visibly marks content that is awaiting approved business data or assets.
 * Deliberately off brand (amber) so it can't be mistaken for finished content.
 */
export function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span
      className={`inline-block rounded border border-dashed border-amber-700 bg-amber-50 px-2 py-0.5 caption-4 text-amber-900 ${className}`}
    >
      Placeholder: {label}
    </span>
  );
}
