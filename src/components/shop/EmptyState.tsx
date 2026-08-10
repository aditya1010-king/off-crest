import { PackageSearch } from "lucide-react";

export function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-24 px-6">
      <PackageSearch size={48} strokeWidth={1.2} className="opacity-40 mb-5" />
      <h3 className="font-display text-2xl mb-2">No products found</h3>
      <p className="opacity-60 text-sm max-w-sm mb-6">
        Try a different search term or clear your filters to see the full collection.
      </p>
      <button
        onClick={onClear}
        className="font-mono text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-sm border-2 border-paper"
      >
        Clear Filters
      </button>
    </div>
  );
}
