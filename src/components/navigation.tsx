import Link from "next/link";

const links = [
  { href: "/blog", label: "Blog" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-purple-900/60 bg-slate-900">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="font-semibold text-pink-300">
          Autumn&apos;s Cubbyhole
        </Link>
        <div className="flex items-center gap-5 text-sm text-slate-300">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
