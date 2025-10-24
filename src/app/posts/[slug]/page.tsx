import { getAllPosts, getPost } from "@/lib/md"

type Props = { params: { slug: string } }

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { meta } = await getPost(params.slug)
  return {
    title: meta.title,
    description: meta.excerpt || `${meta.title} - 我的博客`,
  }
}

export default async function PostPage({ params }: Props) {
  const { meta, html } = await getPost(params.slug)

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">{meta.title}</h1>
      <p className="mt-2 text-sm text-gray-500">
        {meta.date} · {meta.readingTime}
      </p>

      <article
        className="prose prose-zinc dark:prose-invert mt-6"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </main>
  )
}
