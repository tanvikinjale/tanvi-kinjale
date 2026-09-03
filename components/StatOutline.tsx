/** Giant stroke-only numeral with the thin orange tick, from the reference. */
export default function StatOutline({
  value,
  label,
  note,
}: {
  value: string;
  label: string;
  note: string;
}) {
  return (
    <div className="relative pl-6">
      <span aria-hidden className="bg-orange absolute top-1 left-0 h-16 w-px" />
      <div className="numeral-outline display text-[clamp(3.5rem,7vw,5.5rem)] select-none">
        {value}
      </div>
      <h3 className="mt-4 text-lg font-semibold tracking-tight">{label}</h3>
      <p className="text-ink-mute mt-1.5 max-w-[26ch] text-sm leading-relaxed">
        {note}
      </p>
    </div>
  );
}
