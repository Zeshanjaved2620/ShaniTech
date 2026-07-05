import { useEffect, useState } from "react";

const words = [
  "Artificial Intelligence",
  "Web Development",
  "Cybersecurity",
  "Cloud & DevOps",
  "Consumer Gadgets",
  "Startups & Product",
];

const Hero = () => {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2600);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      <div className="wrap hero-anim">
        <div className="eyebrow">
          <span className="dot"></span>
          LATEST SIGNAL • UPDATED DAILY
        </div>

        <h1>
          Decoding technology,
          <br />
          <span className="grad">one article at a time.</span>
        </h1>

        <p className="hero-sub">
          Zeshan Tech is where deep research meets plain language —
          sharp, honest writing on the tools and ideas shaping how
          we build.
        </p>

        <div className="rotating-line mono">
          Deep dives into{" "}
          <span className="rot-word">
            {words[wordIndex]}
          </span>
          <span className="cursor"></span>
        </div>

        <div className="hero-ctas">
          <a href="#articles" className="btn btn-primary">
            Explore Articles →
          </a>

          <a href="#newsletter" className="btn btn-ghost">
            Get Weekly Digest
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <div className="num">
              <span className="accentc">260</span>+
            </div>
            <div className="label">
              Articles Published
            </div>
          </div>

          <div className="stat">
            <div className="num">
              <span className="accentc">48</span>K
            </div>
            <div className="label">
              Monthly Readers
            </div>
          </div>

          <div className="stat">
            <div className="num">
              <span className="accentc">9</span>
            </div>
            <div className="label">
              Core Categories
            </div>
          </div>

          <div className="stat">
            <div className="num">
              <span className="accentc">4</span>+ yrs
            </div>
            <div className="label">
              On the Beat
            </div>
          </div>
        </div>
      </div>

      <div className="waveform">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="waveGrad"
              x1="0"
              y1="0"
              x2="1"
              y2="0"
            >
              <stop
                offset="0%"
                stopColor="#59E8C4"
                stopOpacity="0"
              />
              <stop
                offset="50%"
                stopColor="#59E8C4"
                stopOpacity="0.9"
              />
              <stop
                offset="100%"
                stopColor="#6C8CFF"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>

          <path d="M0,60 C50,20 90,100 140,60 C190,20 230,100 280,60 C330,20 370,100 420,60 C470,20 510,100 560,60 C610,20 650,100 700,60 C750,20 790,100 840,60 C890,20 930,100 980,60 C1030,20 1070,100 1120,60 C1150,40 1170,70 1200,60" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;