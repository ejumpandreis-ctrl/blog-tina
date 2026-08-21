import Link from "next/link";
import ContactForm from "@/components/contact-form";
import { getForm } from "@/lib/content";
import HomepageSlider from "@/components/homepage-slider";
import RichTextContent from "@/components/rich-text-content";

type Block = {
  _template?: string;
  [key: string]: any;
};

export default function PageBlocks({ blocks }: { blocks: Block[] }) {
  return <div className="page-blocks">{blocks.map((block, index) => {
    const key = `${block._template || "block"}-${index}`;
    if (block._template === "banner") return <section className="builder-banner" key={key} style={block.image ? { backgroundImage: `linear-gradient(90deg, rgba(13,13,13,.96), rgba(13,13,13,.55)), url(${block.image})` } : undefined}><div><p className="eyebrow">{block.eyebrow}</p><h2>{block.title}</h2><p>{block.text}</p>{block.buttonLink && <Link href={block.buttonLink} className="button-link">{block.buttonLabel || "Află mai multe"}</Link>}</div></section>;
    if (block._template === "columns") return <section className="builder-section" key={key}><p className="eyebrow">{block.title}</p><div className="builder-columns" style={{ gridTemplateColumns: `repeat(${Math.max(1, Number(block.columns) || block.items?.length || 1)}, minmax(0, 1fr))` }}>{(block.items || []).map((item: Block, itemIndex: number) => <article className="builder-column" key={`${item.title}-${itemIndex}`}>{item.image && <img src={item.image} alt="" /> }<h3>{item.title}</h3><p>{item.text}</p>{item.link && <Link href={item.link} className="text-link">{item.linkLabel || "Află mai multe"} →</Link>}</article>)}</div></section>;
    if (block._template === "slider") return <section className="builder-section" key={key}><p className="eyebrow">{block.title}</p><HomepageSlider slides={block.slides || []} /></section>;
    if (block._template === "contactForm") { const form = getForm(block.form || "contact"); return form ? <section className="builder-section builder-contact" key={key}><h2>{block.title}</h2><p className="lead">{block.intro}</p><ContactForm fields={form.fields || []} /></section> : null; }
    if (block._template === "richText") return <section className="builder-section prose" key={key}><RichTextContent content={block.content} /></section>;
    return null;
  })}</div>;
}