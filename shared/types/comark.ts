import type { MarkdownDocument } from "comark";

export interface Frontmatter {
  head: {
    title: string;
  };
}

export type TypedDocument = MarkdownDocument<Record<string, any>, Partial<Frontmatter>>;
