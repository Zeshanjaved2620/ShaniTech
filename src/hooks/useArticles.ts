import { useEffect, useState } from "react";
import { getArticles } from "../services/articleService";
import type { Article } from "../services/articleService";

export const useArticles = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      const data = await getArticles();
      setArticles(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    articles,
    loading,
    reload: loadArticles,
  };
};