import { notFound } from 'next/navigation'
import { ArticlePage } from '@/components/pages/ArticlePage'
import { articles, getArticle } from '@/data/articles'
import { articleMeta } from '@/lib/pageMeta'

export const dynamicParams = false
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return articleMeta(slug, 'en')
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const a = getArticle(slug)
  if (!a) notFound()
  return <ArticlePage a={a} lang="en" />
}
