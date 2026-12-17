import React from 'react';

// Fixed figures from a separate Tokyo simulation study (5 seeds; morning, midday, evening).
export default function Tokyo() {
  return (
    <section>
      <h1>Tokyo junction test</h1>
      <p className="lede">Route 20, Minami-Karasuyama, Setagaya. Main-road volumes from public MLIT / JARTIC counts, 9 to 13 November 2026. Side-road traffic, turns and signal settings are assumed. Simulation, not field data.</p>
      <div className="card">
        <h2>Average delay per vehicle (lower is better)</h2>
        <div className="scroll"><table><thead><tr><th>Sensing</th><th>Lighter side road</th><th>Busier side road</th></tr></thead><tbody><tr><th>Fixed-time signals</th><td>28.0 s</td><td>42.3 s</td></tr><tr><th>Camera, 80 m</th><td>23.1 s</td><td>29.0 s</td></tr><tr><th>Pole network, 150 m spacing</th><td>22.7 s</td><td>28.9 s</td></tr></tbody></table></div>
        <p>Against tuned fixed-time signals, the pole network cut delay by about 19% and 32%. It matched the camera; the difference is too small to claim more.</p>
      </div>
      <div className="card">
        <h2>Pole spacing</h2>
        <p>Average delay, lighter / busier side road.</p>
        <div className="scroll"><table><thead><tr><th>Spacing</th><th>Poles sharing counts</th><th>Independent poles</th></tr></thead><tbody><tr><th>150 m</th><td>22.7 / 28.9 s</td><td>24.6 / 31.3 s</td></tr><tr><th>300 m</th><td>26.4 / 32.9 s</td><td>23.7 / 29.8 s</td></tr><tr><th>400 m</th><td>30.6 / 37.2 s</td><td>23.4 / 29.9 s</td></tr><tr><th>600 m</th><td>35.6 to 39.9 / 41.5 to 46.3 s</td><td>23.5 / 29.1 s</td></tr></tbody></table></div>
        <p>With shared counts, 150 m was the best spacing tested and results worsened from 300 m. At wider spacing, independent poles did better.</p>
      </div>
      <div className="card">
        <h2>Where it falls short, and what is not yet known</h2>
        <ul>
          <li>95th-percentile delay, lighter / busier: poles 56 / 66 s, camera 47 / 63 s, fixed 55 / 89 s. In lighter traffic the poles' worst delays were longer than the camera's.</li>
          <li>With one vehicle stopped for 10 minutes: poles 23.2 / 29.5 s, camera 23.6 / 29.1 s, fixed 28.6 / 42.8 s.</li>
          <li>One junction only. Buses, two-wheelers, bicycles and pedestrians are not modelled.</li>
          <li>Safety effects and whole-journey times across a city are not studied. A connected-corridor pilot is the next step.</li>
        </ul>
      </div>
    </section>
  );
}
