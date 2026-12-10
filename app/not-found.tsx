import Link from "next/link";
import { ArrowUpRight, Compass, Home, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NotFoundCountdown } from "./components/not-found-countdown";
import { NotFoundIllustration } from "./components/not-found-illustration";
import "./not-found.css";

export default function NotFound() {
  return (
    <main className="lost-page">
      <Link className="lost-wordmark" href="/">sohhongyu.dev</Link>
      <div className="lost-layout">
        <div className="lost-explorer">
          <NotFoundIllustration />
          <nav className="lost-signpost" aria-label="Explore the site"><Link href="/">Home ↗</Link><Link href="/projects">Projects ↗</Link><Link href="/about">About ↗</Link></nav>
        </div>
        <section className="lost-message" aria-labelledby="lost-title">
          <p className="lost-code" aria-hidden="true">404</p>
          <h1 id="lost-title">Page not found!</h1>
          <p className="lost-description">Looks like you&apos;ve wandered into<br className="lost-break" /> uncharted territory...</p>
          <div className="lost-actions">
            <Button asChild className="lost-home"><Link href="/"><Home aria-hidden="true" /> Back to Home <ArrowUpRight aria-hidden="true" /></Link></Button>
            <Button asChild variant="outline" className="lost-projects"><Link href="/projects"><Compass aria-hidden="true" /> Explore Projects <ArrowUpRight aria-hidden="true" /></Link></Button>
          </div>
          <NotFoundCountdown />
        </section>
        <aside className="lost-note">
          <span className="lost-tape" aria-hidden="true" />
          <h2>Possible reasons:</h2>
          <ul>
            <li>The page moved.</li>
            <li>I forgot to push to production.</li>
            <li>It worked on localhost.</li>
            <li>The AI said it was fixed.</li>
          </ul>
          <Sparkles className="lost-sparkle" aria-hidden="true" />
        </aside>
      </div>
    </main>
  );
}
