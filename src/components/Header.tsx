"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { nav, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(pathname !== "/");
  const film = pathname === "/";

  useEffect(() => {
    setOpen(false);
    if (pathname !== "/") {
      setSolid(true);
      return;
    }
    const onScroll = () => setSolid(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <header
      className={`site-header${film ? " is-film" : ""}${solid ? " is-solid" : ""}`}
    >
      <div className="header-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Logo className="brand-mark" />
          <span className="brand-text">
            <strong>Paimon Finance Tech</strong>
            <span>paimonlabs.tech</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                pathname === item.href || pathname.startsWith(`${item.href}/`)
                  ? "page"
                  : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="header-cta" data-magnetic>
          Contact engineering
        </Link>

        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      <nav className={`mobile-nav${open ? " open" : ""}`} aria-label="Mobile">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </Link>
        ))}
        <Link href="/contact" onClick={() => setOpen(false)}>
          Contact engineering
        </Link>
        <a href={site.productUrl} onClick={() => setOpen(false)}>
          Paimon Finance
        </a>
      </nav>
    </header>
  );
}
