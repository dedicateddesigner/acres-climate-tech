
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Header.module.scss";

const navigationItems = [
  { label: "What We Do", href: "/#what-we-do" },
  { label: "Our Approach", href: "/#how-we-work" },
  { label: "ACRES Tech", href: "/#acres-tech" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/#about" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let previousScrollY = window.scrollY;
    let ticking = false;

    const updateHeader = () => {
      const currentScrollY = window.scrollY;
      const difference = currentScrollY - previousScrollY;

      if (currentScrollY < 80) {
        setVisible(true);
      } else if (Math.abs(difference) > 5) {
        if (difference > 0 && !menuOpen) {
          setVisible(false);
        } else if (difference < 0) {
          setVisible(true);
        }
      }

      previousScrollY = currentScrollY;
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`${styles.header} ${visible || menuOpen ? styles.headerVisible : styles.headerHidden
        }`}
    >
      <div className={styles.inner}>
        <Link
          className={styles.logoLink}
          href="/"
          aria-label="ACRES home"
          onClick={closeMenu}
        >
          <Image
            className={styles.logo}
            src="/acres-logo.svg"
            alt="ACRES"
            width={200}
            height={49}
            priority
          />
        </Link>

        <nav
          id="primary-navigation"
          className={`${styles.navigation} ${menuOpen ? styles.navigationOpen : ""
            }`}
          aria-label="Primary navigation"
        >
          <ul className={styles.navigationList}>
            {navigationItems.map((item) => (
              <li key={item.label}>
                <Link
                  className={styles.navigationLink}
                  href={item.href}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            className={styles.cta}
            href="/contact"
            onClick={closeMenu}
          >
            Partner With Us
          </Link>
        </nav>

        <button
          className={`${styles.menuToggle} ${menuOpen ? styles.menuToggleOpen : ""
            }`}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => {
            setMenuOpen((open) => !open);
            setVisible(true);
          }}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
