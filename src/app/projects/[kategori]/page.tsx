import { notFound } from "next/navigation";
import ProjectsView from "@/components/ProjectsView";
import { projectCategories } from "@/data/categories";

export function generateStaticParams() {
  return projectCategories.map((c) => ({ kategori: c.slug }));
}

export default async function ProjectCategoryPage({
  params,
}: {
  params: Promise<{ kategori: string }>;
}) {
  const { kategori } = await params;

  if (!projectCategories.some((c) => c.slug === kategori)) {
    notFound();
  }

  return <ProjectsView activeSlug={kategori} />;
}