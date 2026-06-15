import { ChapterPage } from "@/components/ChapterPage";

export default async function DiaryChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ChapterPage sectionSlug="diary" slug={slug} />;
}
