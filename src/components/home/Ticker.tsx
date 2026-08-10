export function Ticker({ items }: { items: string[] }) {
  const list = [...items, ...items];
  return (
    <div className="w-full overflow-hidden py-3 border-y-2 border-ink bg-crest-red">
      <div className="flex w-max motion-safe:animate-[marquee_24s_linear_infinite] hover:[animation-play-state:paused]">
        {list.map((t, i) => (
          <span
            key={i}
            className="font-mono text-xs md:text-sm font-bold uppercase tracking-widest px-6 whitespace-nowrap text-paper"
          >
            {t} &nbsp;&bull;
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </div>
  );
}
