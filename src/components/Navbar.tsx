"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearch } from "./search/SearchProvider";
import { CloudIcon, SearchIcon, GridIcon, FlameIcon, CardsIcon, SparkIcon, MenuIcon, CloseIcon, BookIcon } from "./icons";
import { cn } from "@/lib/cn";
import { authorUrl } from "@/components/SiteFooter";

const links = [
  { href: "/dashboard", label: "Dashboard", Icon: GridIcon },
  { href: "/practice", label: "MCQ Practice", Icon: SparkIcon },
  { href: "/explanations", label: "Answer Key", Icon: BookIcon },
  { href: "/flashcards", label: "Flashcards", Icon: CardsIcon },
  { href: "/exam-night", label: "Exam Night", Icon: FlameIcon },
];

export function Navbar() {
  const pathname = usePathname();
  const { setOpen } = useSearch();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);

  // Close the mobile menu on navigation (render-time, not an effect).
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4">
        <nav
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300",
            scrolled ? "glass-strong shadow-lg" : "bg-transparent"
          )}
        >
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-blue-500 via-cyan-400 to-purple-500 shadow-[0_0_20px_-4px_rgba(56,189,248,0.7)]">
              <CloudIcon className="h-5 w-5 text-white" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-tight text-white">
                IT436 <span className="gradient-text">Cloud Master</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500">
                Revision Platform
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {links.map(({ href, label, Icon }) => {
              const activeLink = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    activeLink ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:border-cyan-400/30 hover:text-cyan-300 md:inline-flex"
            >
              Made by Youssef Mohamed
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-400 transition-colors hover:text-white"
            >
              <SearchIcon className="h-4 w-4" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-white/15 px-1.5 text-[10px] sm:inline">
                ⌘K
              </kbd>
            </button>
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-2 overflow-hidden lg:hidden"
            >
              <div className="glass-strong flex flex-col gap-1 rounded-2xl p-2">
                {links.map(({ href, label, Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      pathname.startsWith(href)
                        ? "bg-white/10 text-white"
                        : "text-slate-300 hover:bg-white/5"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </Link>
                ))}
                <Link
                  href={authorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 flex items-center justify-center rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-slate-400 transition-colors hover:bg-white/5 hover:text-cyan-300"
                >
                  Made by Youssef Mohamed
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
