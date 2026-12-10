"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COLLECTIONS } from "@/lib/schema";

const LINKS = [
  ["/admin", "Dashboard"],
  ["/admin/theme", "Theme Color"],
  ["/admin/settings", "Website Settings"],
  ...Object.entries(COLLECTIONS).map(([key, c]) => [`/admin/content/${key}`, c.label]),
  ["/admin/messages", "Messages"],
];

export default function AdminNav() {
  const path = usePathname();
  return (
    <nav className="a-nav">
      {LINKS.map(([href, label]) => (
        <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
