import content from '../config/content.json';
import { useState } from 'react';
import nav from '../config/navigation.json';
import profile from '../config/profile.json';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <a href="#top" className="logo">{profile.initials}</a>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label={content.navbar.menuLabel} aria-expanded={open} aria-controls="site-nav">☰</button>
      <nav id="site-nav" className={open ? 'open' : ''}>
        {nav.map((n) => (
          <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>{n.label}</a>
        ))}
        <a className="btn btn-outline" href={`${import.meta.env.BASE_URL}${profile.resumeUrl}`} target="_blank" rel="noreferrer">{content.navbar.resumeButton}</a>
      </nav>
    </header>
  );
}
