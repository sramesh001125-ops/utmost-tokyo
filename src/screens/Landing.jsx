import React from 'react';

const CARDS = [
  {
    title: 'What is it',
    body:
      'A replay of saved simulation results for a 4 km urban corridor with signal junctions. Four sensing ideas are stitched into one traffic controller, and a selector decides which one to trust.',
  },
  {
    title: 'What can I do',
    body:
      'Pick a demand level and a sensing config, compare average delay with fixed-time, check estimation error and data age, and watch the selector switch sources.',
  },
  {
    title: 'Where next',
    body:
      'Read the honest findings first. Other corridors, other traffic and field data would be needed before any wider conclusion.',
  },
];

export default function Landing() {
  return (
    <section>
      <div className="hero">
        <h1 className="logo">UTMOST</h1>
        <p className="tagline">Which traffic sensing actually cuts delay? Test it before you buy it.</p>
        <p className="lede">
          Simulation results from a Tokyo junction test and an earlier 4 km mixed-traffic corridor
          study.
        </p>
        <p className="deep-tech">
          Deep tech: software that controls physical infrastructure, with sensors, poles, drones and
          signals, tested in simulation before any road is touched.
        </p>
        <div className="actions">
          <a className="btn primary" href="#/tokyo">Tokyo results</a>
          <a className="btn" href="#/lab">Corridor lab</a>
        </div>
      </div>

      <div className="cards three">
        {CARDS.map((c) => (
          <article className="card" key={c.title}>
            <h2>{c.title}</h2>
            <p>{c.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
