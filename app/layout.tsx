// /app/layout.tsx
import "./globals.css";
import { SidebarNav } from "@/components/sidebarNav";
import { brand } from "@/brand/brand";

export const metadata = {
  title: `${brand.name} — Brand Guidelines`,
  description: brand.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-neutral-900">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <header className="mb-8">
            <div className="text-sm text-neutral-500">Brand Guidelines</div>
            <h1 className="text-2xl font-semibold">{brand.name}</h1>
            <p className="mt-1 text-neutral-600">{brand.tagline}</p>
          </header>

          <div className="grid gap-8 md:grid-cols-[220px_1fr]">
            <aside className="md:sticky md:top-8 md:self-start">
              <SidebarNav />
            </aside>
            <main className="prose prose-neutral max-w-none">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
