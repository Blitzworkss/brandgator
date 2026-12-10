"use client";

import Link from "next/link";
import { BRAND_CONTACT, NAV_LINKS } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/common/Button";

interface MobileMenuProps {
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
}

export function MobileMenu({ isOpen, pathname, onClose }: MobileMenuProps) {
  return (
    <div
      id="mobile-navigation-drawer"
      className={cn("mobile-drawer", isOpen && "open")}
      aria-hidden={!isOpen}
    >
      <nav aria-label="Mobile Navigation">
        <ul>
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn("mobile-drawer-link", isActive && "active")}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mobile-drawer-footer">
        <div className="mobile-drawer-meta">
          Call &amp; WhatsApp:{" "}
          <a href={BRAND_CONTACT.phoneHref}>{BRAND_CONTACT.phoneDisplay}</a>
        </div>
        <Button href="/contact" onClick={onClose}>
          Let&apos;s Talk
        </Button>
      </div>
    </div>
  );
}
