import { useEffect, useState } from 'react';
import projects from '../config/projects.json';
import content from '../config/content.json';
import Section from './Section.jsx';

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function Slides({ images, title }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(reduceMotion);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (images.length < 2 || paused || hover) return;
    const t = setInterval(() => setI((n) => (n + 1) % images.length), 3000);
    return () => clearInterval(t);
  }, [images.length, paused, hover]);
  return (
    <div className="preview" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)} onBlur={() => setHover(false)}>
      {images.map((src, n) => (
        <img key={src} src={`${import.meta.env.BASE_URL}${src}`} alt={`${title} screenshot ${n + 1} of ${images.length}`} loading="lazy"
          width="800" height="500" className={n === i ? 'on' : ''} aria-hidden={n !== i} />
      ))}
      <div className="controls">
        <button className="pause" onClick={() => setPaused(!paused)}
          aria-label={paused ? content.projects.playLabel : content.projects.pauseLabel}>{paused ? '▶' : '❚❚'}</button>
        {images.map((src, n) => (
          <button key={src} className={`dot${n === i ? ' on' : ''}`} aria-label={`Screenshot ${n + 1}`}
            aria-current={n === i} onClick={() => setI(n)} />
        ))}
      </div>
    </div>
  );
}

// Loads the live site only after the visitor hovers, focuses or taps it.
function Glimpse({ url, title }) {
  const [on, setOn] = useState(false);
  const host = new URL(url).host;
  return (
    <a className="preview glimpse" href={url} target="_blank" rel="noreferrer"
      aria-label={`${title}: ${content.projects.liveLabel}`}
      onMouseEnter={() => setOn(true)} onFocus={() => setOn(true)} onTouchStart={() => setOn(true)}>
      {on ? (
        <iframe src={url} title={`${title} preview`} aria-hidden="true" tabIndex={-1}
          sandbox="allow-scripts" referrerPolicy="no-referrer" />
      ) : (
        <span className="glimpse-placeholder" aria-hidden="true">
          <span className="glimpse-host">{host}</span>
          <span>{content.projects.previewHint}</span>
        </span>
      )}
    </a>
  );
}

export default function Projects() {
  return (
    <Section id="projects">
      <div className="grid">
        {projects.map((p) => (
          <div key={p.title} className="card project">
            {p.screenshots ? <Slides images={p.screenshots} title={p.title} /> : p.live && <Glimpse url={p.live} title={p.title} />}
            <h3><span aria-hidden="true">{p.icon}</span> {p.title}</h3>
            <p className="muted">{p.description}</p>
            <div className="chips">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
            <div className="project-links">
              <a className="accent" href={p.repo} target="_blank" rel="noreferrer">{content.projects.linkLabel}</a>
              {p.live && <a className="accent" href={p.live} target="_blank" rel="noreferrer">{content.projects.liveLabel}</a>}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
