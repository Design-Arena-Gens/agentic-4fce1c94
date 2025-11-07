import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/a-level", label: "A-Level Maths" },
  { href: "/further-maths", label: "Further Maths" },
  { href: "/#practice", label: "Practice Lab" }
];

export function NavBar() {
  return (
    <nav className="nav">
      <Link href="/" className="nav-logo">
        <span>π</span>
        Maths Mastery
      </Link>
      <div className="nav-links">
        {links.map(link => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
