"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { CommandPalette } from "./command-palette";
import { ThemeToggle } from "./theme-toggle";
import { Rocket, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin, FaYoutube, FaEnvelope } from "react-icons/fa6";
import { BrushUnderline, TapeAccent } from "./paper-details";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About & Resume" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const interactionHref = pathname === "/" ? "#camera-lab" : "/#camera-lab";
  const eventBuildsHref = pathname === "/" ? "#event-builds" : "/#event-builds";
  const contactHref = pathname === "/" ? "#contact" : "/#contact";

  function current(href: string) {
    if (href === "/projects" && pathname === "/projects/housecut") return undefined;
    return pathname === href || (href !== "/" && pathname.startsWith(href + "/")) ? "page" : undefined;
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuTrigger.current?.focus();
        }
      }}>
        <span className="header-paper-shadow" aria-hidden="true"><span /></span>
        <Link className="site-wordmark" href="/" aria-label="Soh Hong Yu, home">
          <span>sohhongyu.dev</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ href, label }) => <Link key={href} href={href} aria-current={current(href)}>{label}</Link>)}
        </nav>
        <Link className="header-contact" href={contactHref}>Contact <span aria-hidden="true">↗</span></Link>
        <CommandPalette />
        <ThemeToggle />
        <div className="mobile-actions">
          <Button
            className="menu-trigger"
            ref={menuTrigger}
            variant="outline"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </Button>
        </div>
      </header>
      {menuOpen && (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile navigation" onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMenuOpen(false);
            menuTrigger.current?.focus();
          }
        }}>
          {navigation.map(({ href, label }) => <Link key={href} href={href} aria-current={current(href)} onClick={() => setMenuOpen(false)}>{label}</Link>)}
          <Link href={eventBuildsHref} onClick={() => setMenuOpen(false)}>Event builds</Link>
          <Link href={interactionHref} onClick={() => setMenuOpen(false)}>Play</Link>
          <a href={contactHref} onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
      )}
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span className="footer-torn-overlap" aria-hidden="true"><span /></span>
      <div className="scrapbook-footer-grid">
        <div className="footer-mascot" aria-hidden="true">
          <Image src="/footer-mascot-paper-short.webp" alt="" width={1000} height={834} sizes="(max-width: 900px) 45vw, 220px" />
          <span className="footer-mascot-name">Soh Hong Yu</span>
        </div>
        <div className="footer-welcome"><h2>Thanks for<br />visiting! <Sparkles aria-hidden="true" /><BrushUnderline className="footer-welcome-underline" /></h2></div>
        <nav className="footer-nav footer-social" aria-label="Social links">
          <TapeAccent /><h2>Find me elsewhere.<BrushUnderline className="footer-social-underline" /></h2>
          <a href="https://github.com/UltraRaptorYT" target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> GitHub <span aria-hidden="true">↗</span></a>
          <a href="https://www.linkedin.com/in/soh-hong-yu-ultraraptor" target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn <span aria-hidden="true">↗</span></a>
          <a href="https://www.youtube.com/@sohhongyu" target="_blank" rel="noreferrer"><FaYoutube aria-hidden="true" /> YouTube <span aria-hidden="true">↗</span></a>
          <a href="mailto:sohhongyu@gmail.com"><FaEnvelope aria-hidden="true" /> Email <span aria-hidden="true">↗</span></a>
        </nav>
        <div className="footer-doodle" aria-hidden="true"><TapeAccent /><Rocket /><span>Build<br />Play<br />Repeat<span className="footer-doodle-underline">.</span></span></div>
      </div>
      <div className="scrapbook-footer-bottom">
        <Link href="/" className="footer-wordmark">sohhongyu.dev</Link>
        <nav className="footer-bottom-nav" aria-label="Footer navigation">
          <Link href="/">Home</Link><Link href="/projects">Projects</Link><Link href="/about">About &amp; Resume</Link>
        </nav>
        <p>© {new Date().getFullYear()} Soh Hong Yu</p>
        <a href="#">Back to top ↑</a>
      </div>
    </footer>
  );
}

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="site-frame">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
