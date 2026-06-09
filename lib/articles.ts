import { promises as fs } from "fs"
import path from "path"
import { Article, ArticleForm } from "./types"
import { v4 as uuidv4 } from "uuid"

const DATA_FILE = path.join(process.cwd(), "data", "articles.json")

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim()
}

async function readArticles(): Promise<Article[]> {
  const data = await fs.readFile(DATA_FILE, "utf-8")
  return JSON.parse(data)
}

async function writeArticles(articles: Article[]): Promise<void> {
  await fs.writeFile(DATA_FILE, JSON.stringify(articles, null, 2), "utf-8")
}

export async function getAllArticles(): Promise<Article[]> {
  return readArticles()
}

export async function getPublishedArticles(): Promise<Article[]> {
  const articles = await readArticles()
  return articles
    .filter((a) => a.status === "published")
    .sort(
      (a, b) =>
        new Date(b.published_at!).getTime() - new Date(a.published_at!).getTime()
    )
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const articles = await readArticles()
  return articles.find((a) => a.slug === slug) ?? null
}

export async function getArticleById(id: string): Promise<Article | null> {
  const articles = await readArticles()
  return articles.find((a) => a.id === id) ?? null
}

export async function createArticle(form: ArticleForm): Promise<Article> {
  const articles = await readArticles()
  const now = new Date().toISOString()
  const article: Article = {
    id: uuidv4(),
    title: form.title,
    slug: slugify(form.title),
    content: form.content,
    cover_url: form.cover_url,
    status: form.status,
    published_at: form.status === "published" ? now : null,
    tags: form.tags,
    author: "Marie Dubois",
    excerpt: form.excerpt,
  }
  articles.push(article)
  await writeArticles(articles)
  return article
}

export async function updateArticle(
  id: string,
  form: Partial<ArticleForm>
): Promise<Article | null> {
  const articles = await readArticles()
  const index = articles.findIndex((a) => a.id === id)
  if (index === -1) return null

  const existing = articles[index]
  const now = new Date().toISOString()

  articles[index] = {
    ...existing,
    title: form.title ?? existing.title,
    slug: form.title ? slugify(form.title) : existing.slug,
    content: form.content ?? existing.content,
    cover_url: form.cover_url ?? existing.cover_url,
    status: form.status ?? existing.status,
    published_at:
      form.status === "published" && !existing.published_at
        ? now
        : existing.published_at,
    tags: form.tags ?? existing.tags,
    excerpt: form.excerpt ?? existing.excerpt,
  }

  await writeArticles(articles)
  return articles[index]
}

export async function deleteArticle(id: string): Promise<boolean> {
  const articles = await readArticles()
  const index = articles.findIndex((a) => a.id === id)
  if (index === -1) return false
  articles.splice(index, 1)
  await writeArticles(articles)
  return true
}
