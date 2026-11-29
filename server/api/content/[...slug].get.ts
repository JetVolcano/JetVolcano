import Horizon from "@shikijs/themes/horizon";
import HorizonBright from "@shikijs/themes/horizon-bright";
import { parseMarkdown } from "comark";
import shiki from "comark/plugins/shiki";

export default defineEventHandler(async (event) => {
  const slug: string = getRouterParam(event, "slug") ?? "";
  const storage = useStorage("assets:content");

  let direct_file = await storage.get<string>(`${slug}.md`);
  let folder_file = await storage.get<string>(`${slug}/index.md`);
  let file: string | null = direct_file || folder_file;
  if (file === null) {
    throw createError({
      status: 404,
      statusText: `Page: /${slug} was not found`,
    });
  }

  return (await parseMarkdown(file, {
    plugins: [
      shiki({
        themes: {
          dark: Horizon,
          light: HorizonBright,
        },
      }),
    ],
  })) as TypedDocument;
});
