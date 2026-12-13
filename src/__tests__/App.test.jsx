import { describe, it, expect, vi, beforeAll } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import App from '../App.jsx';
import VisitCount from '../components/VisitCount.jsx';
import profile from '../config/profile.json';
import projects from '../config/projects.json';
import content from '../config/content.json';

beforeAll(() => {
  window.matchMedia ??= () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  window.IntersectionObserver ??= class { observe() {} disconnect() {} };
});

describe('site renders from config', () => {
  it('shows the name, every section and every project', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(profile.name);
    for (const title of Object.values(content.sections)) {
      expect(screen.getByRole('heading', { level: 2, name: title })).toBeTruthy();
    }
    for (const p of projects) expect(screen.getByRole('heading', { level: 3, name: new RegExp(p.title) })).toBeTruthy();
    cleanup();
  });
});

describe('VisitCount', () => {
  it('renders nothing and makes no request while disabled', () => {
    const f = vi.spyOn(globalThis, 'fetch');
    const { container } = render(<VisitCount />);
    expect(container.textContent).toBe('');
    expect(f).not.toHaveBeenCalled();
    f.mockRestore();
    cleanup();
  });
});
