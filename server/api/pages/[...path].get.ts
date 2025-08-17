import { promises as fs } from "node:fs";
import { join } from "node:path";

export default defineEventHandler(async (event) => {
  const raw = getRouterParam(event, "path") || "";
  const [gameId, d1, d2] = raw.split("/");
  const rel = d1
    ? d2
      ? `${gameId}/${d1}/${d2}.json`
      : `${gameId}/${d1}/index.json`
    : `${gameId}/index.json`;
  try {
    // test
    const filePath = join(process.cwd(), "data/pages", rel);
    return JSON.parse(await fs.readFile(filePath, "utf8"));
  } catch {
    throw createError({
      statusCode: 404,
      statusMessage: `Page Not Found: ${rel}`,
    });
  }
});
