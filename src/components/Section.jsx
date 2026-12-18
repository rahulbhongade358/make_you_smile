// Shared full-height section shell. `tone` sets the soft gradient so neighbouring sections blend into each other.
export default function Section({ id, tone = '', children, className = '', label }) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`relative flex min-h-[100svh] scroll-mt-0 flex-col items-center justify-center overflow-hidden bg-gradient-to-b px-5 py-20 sm:px-8 sm:py-28 ${tone} ${className}`}
    >
      {children}
    </section>
  )
}
