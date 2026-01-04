import fs from "node:fs/promises";
import path from "node:path";
import { compileMDX } from "next-mdx-remote/rsc";

export async function loadMdx(relativePath: string) {
  const fullPath = path.join(process.cwd(), "content", relativePath);
  const source = await fs.readFile(fullPath, "utf8");

  const { content } = await compileMDX({
    source,
    options: { parseFrontmatter: false },
  });

  return content;
}
