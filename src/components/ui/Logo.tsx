export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="8 0 86 88"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="bevel"
      aria-hidden="true"
      className={className}
    >
      <path strokeWidth="6" d="M14 84L52 26V84M88 26V84M32 57H88" />
      <path strokeWidth="4" d="M52 26V20C52 15 62 15 61 8C59 0 46 1 46 10" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="inline-flex items-center gap-1.5 sm:gap-3">
      <LogoMark className="h-9 w-9 shrink-0 sm:h-11 sm:w-11" />
      <span className="hidden flex-col leading-none min-[380px]:flex">
        <span className="whitespace-nowrap font-serif text-[13px] font-bold tracking-[0.12em] sm:text-lg sm:tracking-[0.18em]">
          AH COLLECTION
        </span>
        <span className="mt-1 hidden whitespace-nowrap text-[8px] font-medium uppercase tracking-[0.32em] sm:block">
          Ladies Fashion Boutique
        </span>
      </span>
    </span>
  );
}