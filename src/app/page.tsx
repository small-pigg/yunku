import Link from "next/link"
import { format } from "date-fns"
import zhCN from "date-fns/locale/zh-CN"
import { getAllPosts } from "@/lib/md"

export const revalidate = 60 // ISR：60 秒再生

export default async function HomePage() {
  const posts = await getAllPosts()

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">最新文章</h1>

      <div className="space-y-6">
        {posts.map((p) => (
          <article key={p.slug} className="border rounded-lg p-4 hover:shadow-sm transition">
            <Link href={`/posts/${p.slug}`} className="text-2xl font-semibold hover:underline">
              {p.title}
            </Link>

            <div className="mt-2 text-sm text-gray-500 flex flex-wrap gap-3">
              <span>
                {p.date
                  ? format(new Date(p.date), "yyyy-MM-dd", { locale: zhCN })
                  : "未知日期"}
              </span>
              <span>· {p.readingTime}</span>
              {p.category && <span>· {p.category}</span>}
            </div>

            {p.excerpt && <p className="mt-3 text-gray-700">{p.excerpt}</p>}

            <div className="mt-3 flex flex-wrap gap-2">
              {(p.tags || []).map((t) => (
                <span key={t} className="text-xs rounded bg-gray-100 px-2 py-1">
                  #{t}
                </span>
              ))}
            </div>
          </article>
        ))}

        {posts.length === 0 && <p>还没有文章，去 <code>content/posts</code> 放一篇吧。</p>}
      </div>
    </main>
  )
}
