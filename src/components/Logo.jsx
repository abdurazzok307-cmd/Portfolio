export default function Logo({ className = 'h-10 w-10 text-lg' }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-brand-gradient font-display font-bold text-white shadow-lg shadow-brand-2/30 ${className}`}
    >
      A
    </span>
  );
}
