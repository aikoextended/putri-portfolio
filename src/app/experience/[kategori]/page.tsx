import { notFound } from "next/navigation";
import ExperienceView from "@/components/ExperienceView";
import { experienceCategories } from "@/data/categories";

export function generateStaticParams() {
  return experienceCategories.map((c) => ({ kategori: c.slug }));
}

export default async function ExperienceCategoryPage({
  params,
}: {
  params: Promise<{ kategori: string }>;
}) {
  const { kategori } = await params;

  if (!experienceCategories.some((c) => c.slug === kategori)) {
    notFound();
  }

  return <ExperienceView activeSlug={kategori} />;
}