export function ProductCardSkeleton() {
  return (
    <div className="surface animate-pulse rounded-md border p-3">
      <div className="h-48 rounded-md bg-black/10 dark:bg-white/10" />
      <div className="mt-4 h-4 w-3/4 rounded bg-black/10 dark:bg-white/10" />
      <div className="mt-3 h-4 w-1/2 rounded bg-black/10 dark:bg-white/10" />
      <div className="mt-5 h-10 rounded bg-black/10 dark:bg-white/10" />
    </div>
  );
}

export function PageLoadingSkeleton() {
  return (
    <section className="container-page py-16">
      <div className="h-8 w-48 animate-pulse rounded bg-black/10 dark:bg-white/10" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
}
