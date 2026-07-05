const Band = () => {
  return (
    <section>
      <div className="wrap">
        <div className="band reveal">
          <div className="item">
            <div className="num counter" data-target={260}>
              0
            </div>
            <div className="label">Articles archived</div>
          </div>

          <div className="item">
            <div className="num counter" data-target={97}>
              0
            </div>
            <div className="label">Reader rating (%)</div>
          </div>

          <div className="item">
            <div className="num counter" data-target={15}>
              0
            </div>
            <div className="label">Contributing writers</div>
          </div>

          <div className="item">
            <div className="num counter" data-target={6}>
              0
            </div>
            <div className="label">Years of archives</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Band;