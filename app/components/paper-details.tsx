export function BrushUnderline({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 360 26" preserveAspectRatio="none" aria-hidden="true">
      <path fill="currentColor" d="M2 19C81 7 250 1 359 3l-12 4 11 1-14 4 11 1-5 3C236 13 100 18 7 24l9-4z" />
      <path d="M17 25C115 19 234 16 327 17M42 11C130 2 245 0 331 2" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function InkRays({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 47 48" aria-hidden="true">
      <path d="M5 21 13 4m5 24L35 12M23 37l20-4" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
    </svg>
  );
}

export function TapeAccent({ className = "" }: { className?: string }) {
  return <span className={`paper-tape ${className}`} aria-hidden="true" />;
}

export function ScrapbookScrap({ className = "", variant = "kraft" }: { className?: string; variant?: "kraft" | "grid" }) {
  return <span className={`scrapbook-scrap scrapbook-scrap-${variant} ${className}`} aria-hidden="true" />;
}

export function ScrapbookStar({ className = "" }: { className?: string }) {
  return (
    <svg className={`scrapbook-star ${className}`} viewBox="0 0 48 48" aria-hidden="true"><path d="m24 3 4.5 14.5L44 18l-12 9.5 4 15L24 34 12 42.5l4-15L4 18l15.5-.5z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /></svg>
  );
}

export function ScrapbookMarks({ className = "" }: { className?: string }) {
  return <InkRays className={`scrapbook-marks ${className}`} />;
}

export function BookDoodles({ spacious = false }: { spacious?: boolean }) {
  return <span className="book-doodles" aria-hidden="true">
    <InkRays className="book-doodle-rays book-doodle-rays-top" />
    <svg className="book-doodle-star" viewBox="0 0 48 48"><path d="M24 4c2 11 5 15 16 19-11 3-14 7-16 19-2-12-5-16-16-19C19 19 22 15 24 4Z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" /></svg>
    <svg className="book-doodle-arrow" viewBox="0 0 90 70"><path d="M79 8C64 7 76 29 59 31 43 33 44 17 57 19c19 4-2 39-40 40m9-11L15 59l13 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
    <InkRays className="book-doodle-rays book-doodle-rays-bottom" />
    {spacious && <>
      <svg className="book-doodle-extra-star" viewBox="0 0 48 48"><path d="m24 3 4.5 14.5L44 18l-12 9.5 4 15L24 34 12 42.5l4-15L4 18l15.5-.5z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" /></svg>
      <svg className="book-doodle-extra-spark" viewBox="0 0 48 48"><path d="M24 4c2 11 5 15 16 19-11 3-14 7-16 19-2-12-5-16-16-19C19 19 22 15 24 4Z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" /></svg>
      <InkRays className="book-doodle-extra-rays" />
    </>}
  </span>;
}
