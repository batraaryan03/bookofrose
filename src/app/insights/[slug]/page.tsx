import { ChapterPage } from "@/components/ChapterPage";

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ChapterPage sectionSlug="insights" slug={slug} />;
}
