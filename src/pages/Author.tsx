import { author } from "../data/author";
import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";

const Author = () => {
  return (
    <section className="author-page">
      <div className="wrap">

        <div className="author-card">

          <img
            src={author.image}
            alt={author.name}
            className="author-image"
          />

          <h1>{author.name}</h1>

          <span className="author-role">
            {author.role}
          </span>

          <p className="author-bio">
            {author.bio}
          </p>

          <div className="author-stats">

            <div>
              <h2>{author.stats.articles}</h2>
              <span>Articles</span>
            </div>

            <div>
              <h2>{author.stats.readers}</h2>
              <span>Readers</span>
            </div>

            <div>
              <h2>{author.stats.experience}</h2>
              <span>Experience</span>
            </div>

          </div>

          <div className="author-social">

            <a href={author.social.github}>
              <FiGithub />
            </a>

            <a href={author.social.linkedin}>
              <FiLinkedin />
            </a>

            <a href={author.social.twitter}>
              <FiTwitter />
            </a>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Author;