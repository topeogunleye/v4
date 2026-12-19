export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-full bg-accent-dim px-3 py-1 text-xs font-medium leading-5 text-accent">
      {children}
    </li>
  );
}

export function TagList({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies used">
      {tags.map((t) => (
        <Tag key={t}>{t}</Tag>
      ))}
    </ul>
  );
}
