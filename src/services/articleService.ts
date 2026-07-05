import { supabase } from "../Supabase";

console.log("articleService loaded");

export interface Article {
  id: number;
  title: string;
  category: string;
  author: string;
  image: string;
  description: string;
  content: string;
  slug: string;
  color: string;
  read_time: string;
  created_at: string;
}

/* -------------------------
   GET ALL ARTICLES
--------------------------*/
export const getArticles = async (): Promise<Article[]> => {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("getArticles error:", error);
    throw error;
  }

  return data ?? [];
};

/* -------------------------
   GET ARTICLE BY SLUG
--------------------------*/
export const getArticleBySlug = async (
  slug: string
): Promise<Article | null> => {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) {
    console.error("getArticleBySlug error:", error);
    return null;
  }

  return data;
};

/* -------------------------
   DELETE ARTICLE
--------------------------*/
export const deleteArticle = async (id: number): Promise<void> => {
  const { error } = await supabase
    .from("articles")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("deleteArticle error:", error);
    throw error;
  }
};

/* -------------------------
   UPDATE ARTICLE
--------------------------*/
export const updateArticle = async (
  id: number,
  article: {
    title: string;
    category: string;
    author: string;
    image: string;
    description: string;
    content: string;
    slug?: string;
    color?: string;
    read_time?: string;
  }
): Promise<void> => {
  const { error } = await supabase
    .from("articles")
    .update(article)
    .eq("id", id);

  if (error) {
    console.error("updateArticle error:", error);
    throw error;
  }
};