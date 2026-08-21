import React from "react";

type RichTextNode = {
  text?: string;
  type?: string;
  children?: RichTextNode[];
};

function renderNode(node: RichTextNode, key: string): React.ReactNode {
  if (node.text !== undefined) return node.text;
  const children = (node.children || []).map((child, childIndex) => renderNode(child, `${key}-${childIndex}`));
  if (node.type === "h1" || node.type === "h2" || node.type === "h3") {
    const Heading = node.type;
    return <Heading key={key}>{children}</Heading>;
  }
  if (node.type === "ul") return <ul key={key}>{children}</ul>;
  if (node.type === "ol") return <ol key={key}>{children}</ol>;
  if (node.type === "li") return <li key={key}>{children}</li>;
  if (node.type === "blockquote") return <blockquote key={key}>{children}</blockquote>;
  return <p key={key}>{children}</p>;
}

export default function RichTextContent({ content }: { content: unknown }) {
  if (typeof content === "string") return <>{content.split("\n\n").map((paragraph, index) => paragraph.trim() && <p key={index}>{paragraph}</p>)}</>;
  if (Array.isArray(content)) return <>{content.map((node, index) => renderNode(node as RichTextNode, String(index)))}</>;
  if (content && typeof content === "object") {
    const root = content as RichTextNode;
    return <>{root.children?.map((node, index) => renderNode(node, String(index)))}</>;
  }
  return null;
}
