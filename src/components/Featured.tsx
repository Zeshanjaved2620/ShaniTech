
const Featured = () => {
  return (
    <section id="featured">
      <div className="wrap">
        <div className="featured reveal">
          <div className="featured-visual">
            <svg
              className="circuit"
              viewBox="0 0 400 380"
              fill="none"
            >
              <g stroke="#232B3D" strokeWidth="1">
                <path d="M20 40 H160 V120 H320" />
                <path d="M20 200 H100 V300 H260 V360" />
                <path d="M380 30 V150 H240 V220" />
                <path d="M60 360 V260 H180" />
              </g>

              <g fill="#59E8C4">
                <circle cx="160" cy="120" r="4" />
                <circle cx="320" cy="120" r="4" opacity={0.6} />
                <circle cx="100" cy="300" r="4" opacity={0.7} />
                <circle cx="240" cy="220" r="4" />
              </g>
            </svg>

            <div className="glow-orb"></div>

            <span className="featured-badge">
              ◆ EDITOR&apos;S PICK
            </span>
          </div>

          <div className="featured-content">
            <span className="tag">Artificial Intelligence</span>

            <h3>
              Inside the Silent Rewrite: How On-Device AI Is Quietly
              Replacing the Cloud
            </h3>

            <p>
              Model compression, custom silicon, and a privacy
              backlash are pushing intelligence off the server and
              onto your pocket. Here&apos;s what that shift actually
              changes for developers and readers alike.
            </p>

            <div className="meta-row">
              <div className="avatar">ZT</div>

              <span>Zeshan Ahmed</span>
              <span>·</span>
              <span>12 min read</span>
              <span>·</span>
              <span>Jul 01, 2026</span>
            </div>

            <a href="#" className="read-link">
              Read full article
              <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Featured;