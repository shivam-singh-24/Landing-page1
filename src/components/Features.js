import React from "react";

function Features() {
  return (
    <section className="features">
      <h2>Our Features</h2>
      <div className="feature-list">
        <div className="feature-card">
          <h3>⚡ Fast</h3>
          <p>Lightning-fast performance with React.</p>
        </div>
        <div className="feature-card">
          <h3>📱 Responsive</h3>
          <p>Looks great on all devices.</p>
        </div>
        <div className="feature-card">
          <h3>👌 Easy to Use</h3>
          <p>Simple and intuitive design.</p>
        </div>
      </div>
    </section>
  );
}

export default Features;
