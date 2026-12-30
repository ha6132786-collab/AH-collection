export default function ProductCardSkeleton() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      <div className="aspect-[3/4] w-full bg-neutral-200" />
      <div className="mt-3 h-4 w-3/4 rounded bg-neutral-200" />
      <div className="mt-2 h-4 w-1/3 rounded bg-neutral-200" />
      <div className="mt-3 h-12 w-full rounded-full bg-neutral-200" />
    </div>
  );
}