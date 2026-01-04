// /components/SidebarNav.tsx
import Link from "next/link";

const nav = [{ href: "/", label: "Overview" }];

export function SidebarNav() {
  return (
    <nav className="not-prose">
      <ul className="space-y-1">
        {nav.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block rounded-lg px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
