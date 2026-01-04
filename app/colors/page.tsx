// /app/colors/page.tsx
import { brand } from "@/brand/brand";
import { loadMdx } from "@/lib/mdx";
import { ColorGrid } from "@/components/colorGrid";

export default async function ColorsPage() {
  const Content = await loadMdx("colors.mdx");
  return (
    <>
      {Content}
      <h2 className="mt-10">Palette</h2>
      <ColorGrid groups={brand.colors} />
    </>
  );
}
