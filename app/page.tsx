// /app/page.tsx
import { loadMdx } from "@/lib/mdx";

const Page = async () => {
  const Content = await loadMdx("overview.mdx");
  return <>{Content}</>;
};

export default Page;
