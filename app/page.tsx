import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import PageBlocks from "@/components/page-blocks";
import { getPage } from "@/lib/content";

export const revalidate = 30;

export default function HomePage() {
  const page = getPage("home");
  return <div className="site-shell"><SiteHeader /><main className="page-wrap home-page">{page ? <><h1 className="visually-hidden">{page.title}</h1><PageBlocks blocks={page.blocks} /></> : <p>Configurează pagina Acasă din dashboard.</p>}</main><SiteFooter /></div>;
}
