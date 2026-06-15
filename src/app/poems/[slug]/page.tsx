import { ChapterPage } from "@/components/ChapterPage";

export default async function PoemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ChapterPage sectionSlug="poems" slug={slug} />;
}
