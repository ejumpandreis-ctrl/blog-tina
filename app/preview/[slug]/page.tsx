import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import PageContent from "@/components/page-content";
import { getDraftPage } from "@/lib/content";

export const dynamic = "force-dynamic";

export default function PreviewPage({ params }: { params: { slug: string } }) {
  const page = getDraftPage(params.slug);
  if (!page) notFound();
  return <div className="site-shell"><SiteHeader /><main className="page-wrap"><article className="content-page"><PageContent blocks={page.blocks} content={page.content} /></article></main><SiteFooter /></div>;
}