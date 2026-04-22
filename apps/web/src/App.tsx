const recommendations = [
  {
    title: "Stop idle Kubernetes workloads",
    owner: "Platform Engineering",
    savings: "$4,200 / year"
  },
  {
    title: "Rightsize database clusters",
    owner: "Data Engineering",
    savings: "$3,600 / year"
  },
  {
    title: "Clean unattached storage",
    owner: "Infrastructure",
    savings: "$1,320 / year"
  }
];

export default function App() {
  return (
    <main className="page-shell">
      <section className="hero">
        <p className="eyebrow">FinOps Platform</p>
        <h1>Make cloud savings visible, assignable, and safe to ship.</h1>
        <p className="hero-copy">
          Cloud Cost Optimizer helps CEOs, CTOs, engineers, and FinOps teams
          reduce waste with clear dashboards, ownership, and validated releases.
        </p>

        <div className="metrics">
          <article>
            <span>Monthly spend</span>
            <strong>$48,210</strong>
          </article>
          <article>
            <span>Projected savings</span>
            <strong>$9,120</strong>
          </article>
          <article>
            <span>Open anomalies</span>
            <strong>3</strong>
          </article>
        </div>
      </section>

      <section className="grid">
        <article className="panel">
          <h2>Executive view</h2>
          <p>
            Track savings impact, budget risk, and the teams creating measurable
            cloud efficiency gains.
          </p>
        </article>

        <article className="panel">
          <h2>Engineering control</h2>
          <p>
            Validate infrastructure changes in staging before production with
            CI/CD quality gates and release approvals.
          </p>
        </article>
      </section>

      <section className="panel recommendations">
        <div className="section-header">
          <h2>Top recommendations</h2>
          <p>Actionable work for engineering teams</p>
        </div>

        <div className="recommendation-list">
          {recommendations.map((item) => (
            <article className="recommendation-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.owner}</p>
              <strong>{item.savings}</strong>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

