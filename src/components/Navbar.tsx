import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { nav } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
const ids = nav.map((n) => n.toLowerCase());

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);
  return (
    <header className="sticky top-0 z-20 border-b border-line/60 bg-ink/85 backdrop-blur">
      <nav aria-label="Main" className="wrap flex flex-wrap items-center justify-between py-3">
        <a href="#home" className="font-display text-lg font-bold">MUTHUVEL S.</a>
        <button className="p-2 md:hidden" aria-expanded={open} aria-controls="menu" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <ul id="menu" className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-1 pt-2 md:flex md:w-auto md:flex-row md:pt-0`}>
          {nav.map((n) => (
            <li key={n}>
              <a href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} aria-current={active === n.toLowerCase() ? 'true' : undefined}
                className={`block rounded-md px-3 py-2 text-sm transition-colors hover:text-white ${active === n.toLowerCase() ? 'bg-panel text-white' : 'text-mist'}`}>{n}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
