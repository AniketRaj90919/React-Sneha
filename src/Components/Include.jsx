import "../CSS/Include.css";

function IncludeCard() {
  return (
    <div className="include-card">
      <h3>Authentication Templates</h3>

      <p>
        Beautiful login and signup forms with real-time validation,
        error handling, and seamless localStorage integration.
      </p>
    </div>
  );
}

function Include() {
  return (
    <section id="services" className="include-section">

      <h2>What’s Included</h2>

      <div className="include-container">
        <div className="include-row">
          <IncludeCard />
          <IncludeCard />
          <IncludeCard />
        </div>

        <div className="include-row">
          <IncludeCard />
          <IncludeCard />
          <IncludeCard />
        </div>
      </div>

    </section>
  );
}

export default Include;