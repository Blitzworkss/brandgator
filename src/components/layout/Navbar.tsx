"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND_CONTACT, NAV_LINKS } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { MobileMenu } from "./MobileMenu";
import "./Navbar.css";

export function Navbar() {
  const pathname = usePathname() || "/";
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const menuOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={cn("site-header", scrolled && "scrolled")}>
        <Container className="nav-grid">
          <Link href="/" className="brand-link" aria-label="BrandGator Home">
            <Image
              src={BRAND_CONTACT.logoPath}
              alt="BrandGator Logo"
              width={54}
              height={54}
              className="brand-logo"
              priority
            />
          </Link>

          <nav className="nav-primary" aria-label="Primary Navigation">
            <ul className="nav-center">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(isActive && "active")}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="nav-right">
            <Button href="/contact" className="nav-cta">
              Let&apos;s Talk
            </Button>
            <button
              type="button"
              className="menu-btn"
              aria-label={menuOpen ? "Close Navigation" : "Open Navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() =>
                setOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        pathname={pathname}
        onClose={() => setOpenForPath(null)}
      />
    </>
  );
}
