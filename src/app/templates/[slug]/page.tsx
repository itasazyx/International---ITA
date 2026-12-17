import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { TemplateDetailClient } from "@/components/TemplateDetailClient";
import { templates } from "@/data/templates";

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = templates.find((t) => t.slug === slug);

  if (!template) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <TemplateDetailClient template={template} />
    </>
  );
}
