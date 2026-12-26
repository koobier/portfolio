import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseView from "@/components/CaseView";
import { CASES } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = CASES.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: `${c.name} · case study · Łukasz Kobierecki`,
    description: c.summary.pl,
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!CASES.some((c) => c.slug === slug)) notFound();
  return <CaseView slug={slug} />;
}
