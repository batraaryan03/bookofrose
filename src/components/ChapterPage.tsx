import { getChapter, getAdjacentChapters, getAllChapters } from '@/content/book'
import { ReadingContent } from './ReadingContent'
import { notFound } from 'next/navigation'

interface ChapterPageProps {
  sectionSlug: string
  slug: string
}

export function ChapterPage({ sectionSlug, slug }: ChapterPageProps) {
  const chapter = getChapter(sectionSlug, slug)

  if (!chapter) {
    notFound()
  }

  const { prev, next } = getAdjacentChapters(sectionSlug, slug)

  return <ReadingContent chapter={chapter} prev={prev} next={next} />
}
