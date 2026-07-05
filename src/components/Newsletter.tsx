import { FormEvent, useState } from "react";

const Newsletter = () => {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <section id="newsletter">
      <div className="wrap">
        <div className="newsletter reveal">
          <h2>Stay on frequency.</h2>

          <p>
            One email, every Friday. The stories worth your attention
            — no noise, no filler.
          </p>

          <form className="sub-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="you@domain.com"
              required
            />

            <button
              type="submit"
              className="btn btn-primary"
              style={
                subscribed
                  ? {
                      background:
                        "linear-gradient(135deg,#59E8C4,#6C8CFF)",
                    }
                  : {}
              }
            >
              {subscribed ? "Subscribed ✓" : "Subscribe"}
            </button>
          </form>

          <div className="form-note">
            Free forever · Unsubscribe anytime · No spam, ever.
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;