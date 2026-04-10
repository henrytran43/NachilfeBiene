"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "/", label: "Startseite" },
    { href: "/ueber-mich", label: "Über mich" },
    { href: "/leistungen-preise", label: "Leistungen & Preise" },
    { href: "/buergergeld", label: "Kostenlose Nachhilfe" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-brand-honig shadow-sm group-hover:shadow-md transition-shadow">
              <img 
                src="/logo.png" 
                alt="Nachhilfeinstitut Biene Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-serif font-bold text-xl text-brand-dunkelbraun tracking-tight hidden sm:block">
              Nachhilfe Biene
            </span>
          </Link>

          {/* Desktop Nav & Button Grouped Together */}
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex items-center gap-8">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-brand-honig ${
                    pathname === link.href ? "text-brand-honig" : "text-brand-dunkelbraun/80"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/kontakt"
              className="bg-brand-dunkelbraun text-brand-offwhite px-5 py-2.5 rounded-full text-sm font-medium hover:bg-brand-cappuccino transition-colors inline-block shadow-sm"
            >
              Jetzt anfragen
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-brand-dunkelbraun p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-white shadow-lg border-t border-brand-creme md:hidden"
          >
            <div className="flex flex-col px-4 py-6 space-y-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-medium p-2 rounded-md ${
                    pathname === link.href
                      ? "bg-brand-creme text-brand-dunkelbraun"
                      : "text-brand-dunkelbraun/80 hover:bg-brand-creme/50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-brand-creme">
                <Link
                  href="/kontakt"
                  onClick={() => setIsOpen(false)}
                  className="block text-center bg-brand-honig text-brand-dunkelbraun px-5 py-3 rounded-full text-base font-medium hover:bg-brand-beige transition-colors"
                >
                  Jetzt anfragen
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
