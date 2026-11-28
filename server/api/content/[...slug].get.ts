import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";

import Horizon from "@shikijs/themes/horizon";
import HorizonBright from "@shikijs/themes/horizon-bright";
import { parseMarkdown } from "comark";
import shiki from "comark/plugins/shiki";

async function dirExists(dir: string): Promise<boolean> {
  try {
    return (await stat(dir)).isDirectory();
  } catch {
    return false;
  }
}

export default defineEventHandler(async (event) => {
  const slug: string = getRouterParam(event, "slug") ?? "";

  const base: string = join(process.cwd(), "content");
  let path: string = "";
  if (await dirExists(join(base, slug))) {
    path = join(base, slug, "index.md");
  } else {
    path = join(base, `${slug}.md`);
  }

  try {
    const raw: string = await readFile(path, { encoding: "utf-8" });
    return (await parseMarkdown(raw, {
      plugins: [
        shiki({
          themes: {
            dark: Horizon,
            light: HorizonBright,
          },
        }),
      ],
    })) as TypedDocument;
  } catch {
    const error = createError({
      status: 404,
      statusText: `Page: /${slug} not found`,
    });
    throw error;
  }
});
