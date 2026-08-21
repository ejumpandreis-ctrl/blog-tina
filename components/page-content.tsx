import PageBlocks from "@/components/page-blocks";

export default function PageContent({ blocks, content }: { blocks: unknown[]; content: string }) {
  if (blocks.length > 0) return <PageBlocks blocks={blocks as { _template?: string; [key: string]: any }[]} />;
  return <div className="prose">{content.split("\n\n").map((paragraph, index) => paragraph.trim() && <p key={index}>{paragraph}</p>)}</div>;
}
