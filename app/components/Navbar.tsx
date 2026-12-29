"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  FaBars,
  FaChevronDown,
  FaTimes,
} from "react-icons/fa";

import styles from "./Navbar.module.css";

import {
  navbarLinks,
  type NavItem,
} from "./NavbarData";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Label of the dropdown that is currently open (desktop hover or tap).
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const pathname = usePathname();

  const closeMenus = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  const isActiveItem = (item: NavItem) =>
    item.children
      ? item.children.some((child) => pathname === child.href)
      : pathname === item.href;

  return (
    <header className={styles.navbar}>
      <div className={styles.navInner}>

        {/* =========================
            LOGO
        ========================= */}

        <Link
          href="/"
          className={styles.logo}
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="https://res.cloudinary.com/dcaiszxcb/image/upload/v1786899430/WhatsApp_Image_2026-08-16_at_15.49.04-removebg-preview_nqkobb.png"
            alt="Shreeji Tours & Travels"
          />
        </Link>


        {/* =========================
            NAVIGATION LINKS
        ========================= */}

        <nav
          className={`${styles.navLinks} ${
            mobileOpen ? styles.mobileActive : ""
          }`}
        >
          {navbarLinks.map((item) => {
            const active = isActiveItem(item);

            // Plain link
            if (!item.children) {
              return (
                <Link
                  key={item.label}
                  href={item.href ?? "#"}
                  className={active ? styles.active : ""}
                  onClick={closeMenus}
                >
                  <span>{item.label}</span>
                </Link>
              );
            }

            // Dropdown
            const isOpen = openDropdown === item.label;

            return (
              <div
                key={item.label}
                className={styles.navItem}
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  className={`${styles.parentButton} ${
                    active ? styles.active : ""
                  }`}
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenDropdown(isOpen ? null : item.label)
                  }
                >
                  <span>{item.label}</span>

                  <FaChevronDown
                    className={`${styles.chevron} ${
                      isOpen ? styles.chevronOpen : ""
                    }`}
                  />
                </button>

                <div
                  className={`${styles.dropdown} ${
                    isOpen ? styles.dropdownOpen : ""
                  }`}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className={
                        pathname === child.href ? styles.active : ""
                      }
                      onClick={closeMenus}
                    >
                      <span>{child.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>


        {/* =========================
            MOBILE MENU BUTTON
        ========================= */}

        <button
          type="button"
          className={styles.mobileMenu}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={
            mobileOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <FaTimes />
          ) : (
            <FaBars />
          )}
        </button>

      </div>
    </header>
  );
}