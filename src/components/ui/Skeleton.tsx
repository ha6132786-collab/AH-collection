export default function Skeleton({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block animate-pulse rounded bg-neutral-200 motion-reduce:animate-none ${className}`}
    />
  );
}