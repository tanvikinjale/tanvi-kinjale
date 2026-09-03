/** The small chip that labels every section in the reference: ✳ + caps label. */
export default function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 bg-chip px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] text-ink uppercase">
      <span aria-hidden className="text-orange text-[13px] leading-none">
        ✳
      </span>
      {children}
    </span>
  );
}
