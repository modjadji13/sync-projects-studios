export default function App() {
  const features = [
    "Track project status across teams",
    "Coordinate deadlines in one place",
    "Share priorities with a clear dashboard",
  ];

  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">Project Workspace</p>
        <h1>Sync Projects</h1>
        <p className="lead">
          A clean starter app for organizing active work, timelines, and team
          handoffs.
        </p>
      </section>

      <section className="card-grid">
        {features.map((feature) => (
          <article className="card" key={feature}>
            <h2>{feature}</h2>
            <p>
              Replace this starter content with your own modules, pages, and
              business logic.
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
