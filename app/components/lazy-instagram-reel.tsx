import { BrushUnderline, TapeAccent } from "./paper-details";

export function LazyInstagramReel({ id, number }: { id: string; number: number }) {
  const label = `Field footage / ${String(number).padStart(2, "0")}`;
  const url = `https://www.instagram.com/reel/${id}/`;

  return (
    <figure className="event-reel">
        <TapeAccent />
        <iframe className="event-reel-embed" src={`${url}embed/`} title={`${label} Instagram reel`} loading="lazy" allow="encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        <figcaption>
          <span>{label}<BrushUnderline className="event-reel-underline" /></span>
          <a href={url} target="_blank" rel="noreferrer">Instagram ↗</a>
        </figcaption>
    </figure>
  );
}
