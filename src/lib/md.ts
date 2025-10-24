
import fs from "node:fs/promises"
import path from "node:path"
import matter from "gray-matter"
import readingTime from "reading-time"
import { unified } from "unified"
import remarkParse from "remark-parse"
import remarkGfm from "remark-gfm"
import remarkRehype from "remark-rehype"
import rehypeSlug from "rehype-slug"
import rehypeAutolinkHeadings from "rehype-autolink-headings"
import rehypeHighlight from "rehype-highlight"
import rehypeStringify from "rehype-stringify"

export type PostMeta = {
  slug: string
  title: string
  date: string
  tags?: string[]
  category?: string
  excerpt?: string
  cover?: string
  readingTime: string
}

const POSTS_DIR = path.join(process.cwd(), "content", "posts")

export async function getAllPosts(): Promise<PostMeta[]> {
  const files = await fs.readdir(POSTS_DIR)
  const posts: PostMeta[] = []
  for (const file of files) {
    if (!file.endsWith(".md") && !file.endsWith(".mdx")) continue
    const slug = file.replace(/\.mdx?$/, "")
    const raw = await fs.readFile(path.join(POSTS_DIR, file), "utf8")
    const { data, content } = matter(raw)
    posts.push({
      slug,
      title: data.title ?? slug,
      date: data.date ?? "",
      tags: data.tags ?? [],
      category: data.category ?? "",
      excerpt: data.excerpt ?? "",
      cover: data.cover ?? "",
      readingTime: readingTime(content).text,
    })
  }
  // 最新在前
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1))
}

export async function getPost(slug: string): Promise<{
  meta: PostMeta
  html: string
}> {
  const file = await fs.readFile(path.join(POSTS_DIR, `${slug}.md`), "utf8")
  const { data, content } = matter(file)

  const html = String(
    await unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkRehype, { allowDangerousHtml: true })
      .use(rehypeSlug)
      .use(rehypeAutolinkHeadings, { behavior: "wrap" })
      .use(rehypeHighlight)
      .use(rehypeStringify, { allowDangerousHtml: true })
      .process(content)
  )

  return {
    meta: {
      slug,
      title: data.title ?? slug,
      date: data.date ?? "",
      tags: data.tags ?? [],
      category: data.category ?? "",
      excerpt: data.excerpt ?? "",
      cover: data.cover ?? "",
      readingTime: readingTime(content).text,
    },
    html,
  }
}
