import { Clapperboard, Video } from "lucide-react";
import { LazyInstagramReel } from "./lazy-instagram-reel";
import { BrushUnderline, InkRays } from "./paper-details";
import { archiveProjects } from "../lib/project-archive";
import { ProjectBookButton } from "./project-book-button";

const reels = ["DJk4E4DT5CR", "DKOyaWfpNL3"];

const eventBuilds = [
  { name: "VR Buddha", kind: "Immersive VR", input: "Put on a headset", response: "Step into a virtual world", projectId: "vr-buddha" },
  { name: "Whack-the-Poison", kind: "Event game", input: "Join on-site", response: "Play with the people around you", projectId: "whack-the-poisons" },
  { name: "NFC Lantern Booths", kind: "Physical installation", input: "Tap an NFC station", response: "Trigger a digital response", projectId: null },
  { name: "Walking Lotus", kind: "Responsive installation", input: "Move beside it", response: "Change its colour", projectId: null },
  { name: "Blow the Fire Away", kind: "Microphone game", input: "Blow toward a mic", response: "Change the on-screen visual", projectId: null },
  { name: "Overcooked IRL", kind: "Live multiplayer", input: "Play across six stations", response: "Share timers, judging and live scores", projectId: "overcooked" },
] as const;

export function EventBuilds() {
  return (
    <section className="home-section event-builds-section" id="event-builds" aria-labelledby="event-builds-heading">
      <header className="section-heading section-heading-wide">
        <div>
          <h2 id="event-builds-heading">Beyond the <em>screen.<BrushUnderline className="event-heading-underline" /></em></h2>
        </div>
        <div className="event-reel-intro-wrap"><p className="event-reel-intro">Some behind-the-scenes<br />moments from my work.</p><svg className="event-footage-arrow" viewBox="0 0 90 80" aria-hidden="true"><path d="M80 7C43 10 21 31 15 63m-10-9 10 12 15-11" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
        <InkRays className="event-heading-rays" />
      </header>

      <div className="event-reel-grid">
        <span className="event-footage-doodles" aria-hidden="true">
          <svg className="event-footage-star" viewBox="0 0 48 48"><path d="m24 3 4.5 14.5L44 18l-12 9.5 4 15L24 34 12 42.5l4-15L4 18l15.5-.5z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" /></svg>
          <Video className="event-footage-camera" /><Clapperboard className="event-footage-clapper" />
          <InkRays className="event-footage-rays" />
        </span>
        {reels.map((id, index) => <LazyInstagramReel key={id} id={id} number={index + 1} />)}
      </div>

      <ol className="event-build-list">
        {eventBuilds.map((build, index) => {
          const project = build.projectId ? archiveProjects.find((entry) => entry.id === build.projectId) : null;
          return (
            <li key={build.name}>
              <span className="event-build-index">0{index + 1}</span>
              <span className={`event-build-icon event-doodle event-doodle-left event-doodle-row-${index + 1}`} aria-hidden="true" />
              <div className="event-build-title">
                <span>{build.kind}</span>
                <h3>{build.name}</h3>
              </div>
              <p><span><b>Input</b> {build.input}</span><span><b>Result</b> {build.response}</span></p>
              <span className="event-build-illustration" aria-hidden="true"><span className={`event-doodle event-doodle-right event-doodle-row-${index + 1}`} /><InkRays className="event-build-illustration-rays" /></span>
              {project && <ProjectBookButton project={project} />}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
