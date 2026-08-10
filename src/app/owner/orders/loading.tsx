export default function OwnerOrdersLoading() {
  return (
    <main className="min-h-screen px-5 md:px-8 py-10 md:py-14 bg-ink" aria-busy="true">
      <div className="max-w-5xl mx-auto">
        <div className="h-10 w-48 bg-charcoal rounded-sm mb-10 animate-pulse" />
        <div className="flex flex-col gap-5">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-48 bg-charcoal rounded-md animate-pulse" />
          ))}
        </div>
      </div>
    </main>
  );
}
