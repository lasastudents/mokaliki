"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { nav, site } from "@/lib/content";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openFor, setOpenFor] = useState<string | null>(null);
  // Menu closes automatically on navigation because it is tied to the path it was opened on.
  const open = openFor === pathname;
  const setOpen = (fn: (v: boolean) => boolean) => setOpenFor(fn(open) ? pathname : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "bg-ink/95 shadow-[0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-[76px] items-center justify-between gap-6">
        <Link href="/" aria-label="Mokaliki home" className="relative z-10">
          <Logo priority />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`px-3.5 py-2 text-[14px] font-medium transition-colors ${
                  active ? "text-white" : "text-steel-300 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a href={`tel:${site.phoneHref}`} className="hidden items-center gap-2 whitespace-nowrap font-mono text-[12px] tracking-wide text-steel-300 hover:text-white xl:flex">
            <Phone className="h-3.5 w-3.5 text-amber" /> {site.phone}
          </a>
          <Link href="/quote" className="btn-primary whitespace-nowrap !px-5 !py-2.5">
            Request a quote <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          className="relative z-10 -mr-2 p-2 text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100dvh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-0 -z-0 overflow-hidden bg-ink pt-[76px] lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex flex-col pt-6">
              {[{ href: "/", label: "Home" }, ...nav, { href: "/quote", label: "Request a quote" }].map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <Link
                    href={item.href}
                    className="flex items-baseline gap-4 border-b border-white/10 py-4 font-display text-2xl font-bold text-white"
                  >
                    <span className="font-mono text-xs text-amber">{String(i + 1).padStart(2, "0")}</span>
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <a href={`tel:${site.phoneHref}`} className="mt-8 flex items-center gap-2 font-mono text-sm text-steel-300">
                <Phone className="h-4 w-4 text-amber" /> {site.phone}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
