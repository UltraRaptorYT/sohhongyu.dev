import type { Metadata } from "next";
import Link from "next/link";
import { LazyInstagramReel } from "../components/lazy-instagram-reel";
import { Icon } from "../components/icons";
import { SiteFrame } from "../components/site-shell";
import { archiveProjects } from "../lib/project-archive";

const title = "Event Builds · Soh Hong Yu";
const description = "Six physical-digital event experiences, from immersive VR and interactive installations to multiplayer games.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/booth" },
  robots: { index: false, follow: false },
  openGraph: { title, description, url: "/booth", type: "website" },
};

const booths = [
  { name: "VR Buddha", category: "Immersive experience", input: "Put on the VR headset.", response: "Step into a virtual world at Vesak Day 2024.", projectId: "vr-buddha" },
  { name: "Whack-the-Poison", category: "Interactive game", input: "Join the Vesak Day 2025 game.", response: "Play an event game with the people around you.", projectId: "whack-the-poisons" },
  { name: "NFC Lantern Booths", category: "Physical installation", input: "Tap an NFC station.", response: "The tap triggers a digital response.", projectId: null },
  { name: "Walking Lotus", category: "Responsive installation", input: "Take part beside the installation.", response: "Participant interaction changes its colour.", projectId: null },
  { name: "Blow the Fire Away", category: "Microphone interaction", input: "Blow toward the microphone.", response: "Microphone input changes the on-screen visual.", projectId: null },
  { name: "Multiplayer Event Game", category: "Physical-digital game", input: "Play across six physical stations.", response: "A shared system handles timers, judging and live scores for 80+ youth participants.", projectId: "overcooked" },
] as const;

const reels = ["DJk4E4DT5CR", "DKOyaWfpNL3"];

export default function BoothPage() {
  return (
    <SiteFrame>
      <main className="site-main booth-page secondary-page" id="main">
        <span className="anchor-alias" id="booth-content" />
        <header className="page-intro booth-intro">
          <p className="section-label"><span>FIELD REPORT / BUILDS BEYOND THE SCREEN</span></p>
          <h1>Into the<br /><em>event floor.</em></h1>
          <p className="booth-lede">Virtual worlds, responsive installations, and games that bring people together. Six experiences built for real events and real participants.</p>
          <a className="text-link" href="#in-action">SEE THE BUILDS IN ACTION ↓</a>
          <span className="booth-note">COMMUNITY EVENTS / BESPOKE, NON-COMMERCIAL INSTALLATIONS</span>
        </header>

        <section className="detail-section booth-footage" id="in-action" aria-labelledby="footage-heading">
          <header className="section-heading section-heading-wide"><div><span className="section-label"><span>01</span> FROM THE EVENT FLOOR</span><h2 id="footage-heading">Real moments from<br /><em>the builds.</em></h2></div></header>
          <div className="event-reel-grid">{reels.map((id, index) => <LazyInstagramReel key={id} id={id} number={index + 1} />)}</div>
        </section>

        <section className="detail-section" id="experiences" aria-labelledby="booth-experiences-heading">
          <header className="section-heading section-heading-wide"><div><span className="section-label"><span>02</span> THE COLLECTION / SIX BUILDS</span><h2 id="booth-experiences-heading">Input. Response.<br /><em>People in the middle.</em></h2></div></header>
          <ol className="booth-collection">
            {booths.map((booth, index) => {
              const project = booth.projectId ? archiveProjects.find((entry) => entry.id === booth.projectId) : null;
              return <li className="booth-record" key={booth.name}>
                <span className="booth-record-no">0{index + 1}</span>
                <div className="booth-record-title"><span>{booth.category}</span><h3>{booth.name}</h3></div>
                <div className="booth-mechanism"><div><span>INPUT</span><p>{booth.input}</p></div><i aria-hidden="true">↓</i><div><span>RESPONSE</span><p>{booth.response}</p></div></div>
                <div className="booth-record-links">
                  {project?.website && <a href={project.website} target="_blank" rel="noreferrer">Try the demo <Icon name="arrow" /></a>}
                  {project?.github && <a href={project.github} target="_blank" rel="noreferrer">Source <Icon name="github" /></a>}
                  {project && <Link href={`/projects?project=${project.id}`}>View project ↗</Link>}
                  {!project && <span>IN-PERSON INSTALLATION</span>}
                </div>
              </li>;
            })}
          </ol>
        </section>
        <aside className="booth-closing-note"><span>SHARED PATTERN / READ THE ROOM</span><h2>Physical input.<br /><em>Digital response.</em></h2><p>Different experiences, a common interest in building things that invite people to take part.</p></aside>
      </main>
    </SiteFrame>
  );
}
