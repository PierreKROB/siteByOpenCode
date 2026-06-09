export interface Article {
  id: string
  title: string
  slug: string
  content: string
  cover_url: string
  status: "draft" | "published"
  published_at: string | null
  tags: string[]
  author: string
  excerpt: string
}

export interface ArticleForm {
  title: string
  content: string
  cover_url: string
  status: "draft" | "published"
  tags: string[]
  excerpt: string
}
