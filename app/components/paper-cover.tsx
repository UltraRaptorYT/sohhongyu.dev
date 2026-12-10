import Link from "next/link";
import { ArrowRight, BookOpen, CodeXml, Flag, Mountain, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InteractivePortrait } from "./interactive-portrait";
import { BrushUnderline, InkRays, TapeAccent } from "./paper-details";

const pillars = [
  { title: "Build products", description: "From ideas to useful things.", Icon: CodeXml },
  { title: "Organise communities", description: "Events, education and youth work.", Icon: Users },
  { title: "Explore ideas", description: "Technology, society and the in between.", Icon: BookOpen },
  { title: "Have fun", description: "Games, experiments and side projects.", Icon: Mountain, flag: true },
];

export function PaperCover() {
  return (
    <>
      <section className="paper-cover" id="top" aria-labelledby="cover-title">
        <div className="paper-cover-copy">
          <div className="paper-name">
            <svg className="name-stars" viewBox="0 0 50 100" aria-hidden="true">
              <path d="m26 4-4 20L7 37l16-3 5 15 4-22 11-8-14 2zM13 62l-3 11-8 7 11-3 4 9 1-12 8-8-11 4z" />
            </svg>
            <h1 id="cover-title"><span>Soh</span>{" "}<span>Hong Yu</span></h1>
            <BrushUnderline className="name-underline" />
            <InkRays className="name-rays" />
          </div>
          <p className="paper-proposition">builds things at the intersection of technology, people and impact.</p>
          <p className="paper-introduction">I build useful software, explore business ideas and create interactive experiences that bring people together.</p>
          <div className="paper-actions">
            <Button asChild className="ink-button"><Link href="#work">View my work <ArrowRight aria-hidden="true" /></Link></Button>
            <Button asChild variant="outline" className="ink-button ink-button-outline"><Link href="#contact">Get in touch</Link></Button>
          </div>
        </div>
        <InteractivePortrait />
      </section>
      <section className="paper-pillars" aria-label="The things I like doing">
        {pillars.map(({ title, description, Icon, flag }) => (
          <article className="paper-note" key={title}>
            <TapeAccent />
            <div className="paper-pillar-icon" aria-hidden="true">
              <Icon strokeWidth={1.9} />
              {flag && <Flag className="pillar-flag" />}
            </div>
            <div>
              <h2>{title}</h2>
              <BrushUnderline className="pillar-underline" />
              <p>{description}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
