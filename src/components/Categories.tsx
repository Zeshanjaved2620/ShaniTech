import { categories } from "../data/categories";

const Categories = () => {
  const loopCategories = [...categories, ...categories];

  return (
    <section id="categories">
      <div className="wrap">
        <div className="section-head reveal">
          <h2>Browse by frequency</h2>

          <p>
            Every article is tuned to a category — pick the signal
            you want to follow.
          </p>
        </div>
      </div>

      <div className="marquee-wrap reveal">
        <div className="marquee-track">
          {loopCategories.map((category, index) => (
            <div key={index} className="pill">
              <span
                className="dotc"
                style={{
                  background: category.color,
                }}
              ></span>

              {category.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;