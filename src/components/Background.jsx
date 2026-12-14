export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="animate-blob absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-brand-1 blur-[100px] sm:h-[36rem] sm:w-[36rem]"
        style={{ opacity: 'var(--blob-opacity)' }}
      />
      <div
        className="animate-blob absolute -right-40 top-1/3 h-[26rem] w-[26rem] rounded-full bg-brand-3 blur-[110px] sm:h-[34rem] sm:w-[34rem]"
        style={{ opacity: 'var(--blob-opacity)', animationDelay: '-7s' }}
      />
      <div
        className="animate-blob absolute -bottom-40 left-1/4 h-[24rem] w-[24rem] rounded-full bg-brand-2 blur-[110px] sm:h-[30rem] sm:w-[30rem]"
        style={{ opacity: 'var(--blob-opacity)', animationDelay: '-14s' }}
      />
      <div
        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.25]"
        style={{
          backgroundImage:
            'linear-gradient(rgb(var(--color-line) / 0.05) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--color-line) / 0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />
    </div>
  );
}
