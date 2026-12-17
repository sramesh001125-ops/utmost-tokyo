import React, { useEffect, useState } from 'react';
import { useResults } from './data.js';
import Landing from './screens/Landing.jsx';
import Lab from './screens/Lab.jsx';
import Selector from './screens/Selector.jsx';
import Findings from './screens/Findings.jsx';
import Models from './screens/Models.jsx';
import Tokyo from './screens/Tokyo.jsx';

const ROUTES = [
  { path: '/', label: 'Home', Screen: Landing },
  { path: '/tokyo', label: 'Tokyo test', Screen: Tokyo },
  { path: '/lab', label: 'Corridor lab', Screen: Lab },
  { path: '/selector', label: 'The Selector', Screen: Selector },
  { path: '/findings', label: 'Corridor findings', Screen: Findings },
  { path: '/models', label: 'Models and mounting', Screen: Models },
];

const currentPath = () => {
  const p = window.location.hash.replace(/^#/, '') || '/';
  return ROUTES.some((r) => r.path === p) ? p : '/';
};

export default function App() {
  const [path, setPath] = useState(currentPath());
  const { rows, error } = useResults();

  useEffect(() => {
    const onHash = () => {
      setPath(currentPath());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const route = ROUTES.find((r) => r.path === path);
  const { Screen } = route;

  return (
    <div className="app">
      <header className="top">
        <a className="brand" href="#/" aria-label="UTMOST home">
          UTMOST
        </a>
        <span className="sim-badge" role="note">Simulation, not field data</span>
        <nav aria-label="Main">
          <ul>
            {ROUTES.map((r) => (
              <li key={r.path}>
                <a
                  href={`#${r.path}`}
                  aria-current={r.path === path ? 'page' : undefined}
                  className={r.path === path ? 'active' : ''}
                >
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        {error && <p className="notice">Could not load results.json: {error}</p>}
        {!rows && !error && <p className="notice">Digging up the results...</p>}
        {rows && <Screen rows={rows} />}
      </main>

      <footer>
        <strong>Simulation, not field data.</strong>{' '}
        {path === '/tokyo'
          ? 'One Tokyo junction, a separate study from the corridor screens.'
          : 'Corridor screens: one 4 km corridor, mixed traffic (55% two-wheelers, 45% cars).'}
      </footer>
    </div>
  );
}
