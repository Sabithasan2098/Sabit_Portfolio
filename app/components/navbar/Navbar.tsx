"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import ThemeToggle from "../Theme/ThemeToggle";

type NavLink = {
  name: string;
  href: string;
};

const navLinks: NavLink[] = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [active, setActive] = useState<string>("Home");
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const match = navLinks.find((l) => l.href === `#${id}`);
            if (match) setActive(match.name);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((s) => observer.observe(s));
    return () => sections.forEach((s) => observer.unobserve(s));
  }, []);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    name: string,
  ) => {
    e.preventDefault();
    setActive(name);
    setMenuOpen(false);
    const el = document.querySelector<HTMLElement>(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-[#0a0a0f]/80 backdrop-blur-lg shadow-md shadow-black/5 dark:shadow-black/40"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        {/* ── Logo ── */}
        <motion.a
          href="#home"
          onClick={(e) => handleClick(e, "#home", "Home")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative inline-block select-none"
        >
          {/* গ্লো effect — hover-এ দেখা যায় */}
          <span className="absolute inset-0 rounded-full bg-orange-400/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* মূল লোগো */}
          <span className="relative text-2xl md:text-3xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-x">
              Sabit
            </span>
            <span className="text-gray-800 dark:text-gray-200 transition-transform duration-300 group-hover:translate-y-[-2px] inline-block">
              .
            </span>
          </span>

          {/* আন্ডারলাইন — hover-এ বাম থেকে ডানে আসে */}
          <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-gradient-to-r from-orange-400 to-amber-500 transition-all duration-500 group-hover:w-full" />
        </motion.a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => {
            const isActive = active === link.name;
            return (
              <li key={link.name}>
                <motion.a
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href, link.name)}
                  className={`relative px-3 lg:px-4 py-2 text-sm lg:text-base font-medium rounded-lg transition-colors ${
                    isActive
                      ? "text-orange-500 dark:text-orange-400"
                      : "text-gray-700 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activePill"
                      className="absolute inset-0 bg-orange-400/10 dark:bg-orange-400/15 rounded-lg -z-10"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  {link.name}
                </motion.a>
              </li>
            );
          })}
        </ul>

        {/* Right side: Theme Toggle + Mobile Button */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            className="md:hidden relative w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="absolute w-5 h-0.5 bg-current rounded-full"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="absolute w-5 h-0.5 bg-current rounded-full"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
              transition={{ duration: 0.25 }}
              className="absolute w-5 h-0.5 bg-current rounded-full"
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-white/95 dark:bg-[#0a0a0f]/95 backdrop-blur-lg border-t border-gray-200 dark:border-gray-800"
          >
            <ul className="flex flex-col p-4 gap-1">
              {navLinks.map((link) => {
                const isActive = active === link.name;
                return (
                  <motion.li
                    key={link.name}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.25 }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleClick(e, link.href, link.name)}
                      className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                        isActive
                          ? "bg-orange-400/10 text-orange-500 dark:text-orange-400"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                      }`}
                    >
                      {link.name}
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
