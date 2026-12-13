import { useEffect, useState } from 'react';
import analytics from '../config/analytics.json';

// Loads GoatCounter (records the visit) and shows the site's total visits.
// Set goatcounterCode in config/analytics.json to enable; empty = disabled.
// Skipped for visitors who send Do Not Track or Global Privacy Control.
const optedOut = () => navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true;

export default function VisitCount() {
  const code = analytics.goatcounterCode;
  const [count, setCount] = useState(null);

  useEffect(() => {
    if (!code) return;
    const base = `https://${code}.goatcounter.com`;
    if (!optedOut() && !document.querySelector('script[data-goatcounter]')) {
      const s = document.createElement('script');
      s.async = true;
      s.src = 'https://gc.zgo.at/count.js';
      if (analytics.scriptIntegrity) { s.integrity = analytics.scriptIntegrity; s.crossOrigin = 'anonymous'; }
      s.dataset.goatcounter = `${base}/count`;
      document.body.appendChild(s);
    }
    const ctrl = new AbortController();
    fetch(`${base}/counter/TOTAL.json`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setCount(d.count))
      .catch(() => {});
    return () => ctrl.abort();
  }, [code]);

  if (!code) return null;
  return (
    <span className="visit-count">
      {count != null && <>👁 {count} {analytics.visitsLabel} · </>}
      {analytics.privacyNote}
    </span>
  );
}
