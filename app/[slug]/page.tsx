import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import PageContent from "@/components/page-content";
import { getPage } from "@/lib/content";

export const revalidate = 30;

export default function ContentPage({ params }: { params: { slug: string } }) {
  const page = getPage(params.slug);
  if (!page) notFound();
  return <div className="site-shell"><SiteHeader /><main className="page-wrap"><article className="content-page"><PageContent blocks={page.blocks} content={page.content} /></article></main><SiteFooter /></div>;
}
