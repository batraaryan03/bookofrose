import { ChapterPage } from "@/components/ChapterPage";

export default async function SparrowChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ChapterPage sectionSlug="sparrow" slug={slug} />;
}
