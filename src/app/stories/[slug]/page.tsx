import { ChapterPage } from "@/components/ChapterPage";

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ChapterPage sectionSlug="stories" slug={slug} />;
}
