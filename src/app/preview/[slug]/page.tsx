import { notFound } from "next/navigation";
import { LivePreviewClient } from "@/components/LivePreviewClient";
import { templates } from "@/data/templates";

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export default async function TemplateLivePreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = templates.find((t) => t.slug === slug);

  if (!template) {
    notFound();
  }

  return <LivePreviewClient template={template} />;
}
