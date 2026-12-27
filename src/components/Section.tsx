import type { ReactNode } from 'react';
export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="wrap border-t border-line/60 py-16 md:py-20">
      <h2 id={`${id}-h`} className="mb-8 font-display text-3xl font-bold">{title}</h2>
      {children}
    </section>
  );
}
export const Tags = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">{items.map((t) => <li key={t} className="rounded-md bg-ink px-2.5 py-1 text-sm text-mist ring-1 ring-line">{t}</li>)}</ul>
);
