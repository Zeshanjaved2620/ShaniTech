import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { Article } from "../types";
import { getCategory } from "../data/categories";

export default function ArticleCard({ article, index = 0 }: { article: Article; index?: number }) {
  const category = getCategory(article.category);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="card-surface group flex h-full flex-col p-5"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-scanline" />

      <div className="mb-4 flex items-center justify-between">
        <span
          className="tag-chip"
          style={{ borderColor: `${category?.accent}66`, color: category?.accent }}
        >
          {category?.name}
        </span>
        <span className="font-mono text-[11px] text-ink-faint">{article.readTime}</span>
      </div>

      <h3 className="mb-2 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-signal">
        <Link to={`/article/${article.slug}`}>{article.title}</Link>
      </h3>

      <p className="mb-5 flex-1 text-sm leading-relaxed text-ink-muted">{article.excerpt}</p>

      <div className="flex items-center justify-between border-t border-base-border pt-4">
        <div className="flex flex-wrap gap-1.5">
          {article.tags.map((tag) => (
            <span key={tag} className="font-mono text-[10px] text-ink-faint">
              #{tag.replace(/\s+/g, "")}
            </span>
          ))}
        </div>
        <Link
          to={`/article/${article.slug}`}
          className="font-mono text-xs text-signal opacity-0 transition-opacity group-hover:opacity-100"
        >
          read →
        </Link>
      </div>
    </motion.article>
  );
}