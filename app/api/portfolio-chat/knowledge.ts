// Public-facing interview facts, curated from Hong Yu's 10 December 2026 interview
// and November 2026 resume. This module is imported only by the server route.
// Draft answers and unresolved/private details are deliberately excluded.
export const interviewKnowledge = {
  asOf: "2026-12-10",
  personal: ["Hong Yu's best friend is Kaleb. No other personal details about Kaleb have been supplied for this chatbot."],
  experience: [
    "Hong Yu confirmed the role title Program and Partnership Associate at AI Singapore in December 2026; dates and current employment status are unconfirmed. AI Singapore is a different organisation from Singapore Youth AI, where Hong Yu is an advisor.",
  ],
  approach: [
    "Hackathons are a chance to experiment with unfamiliar technologies and learn, as well as compete. Before AI coding tools became widespread, Hong Yu deliberately tried different databases, frameworks and libraries at hackathons.",
    "He values a distinctive idea that can be explained clearly in the limited time available for a pitch, and likes implementing ideas and learning from the build.",
    "He is relaxed about unsuccessful experiments and prefers discussing what he is working on to naming an all-time best project.",
  ],
  projects: [
    {
      name: "Shape Up!",
      problemAndIdea: "A cooperative two-player puzzle platformer where pose estimation turns people's body positions into platforms. The one-liner is: 'A platformer game, but you are the platform.'",
      motivation: "For the open-ended Hack&Roll theme, Hong Yu wanted a memorable idea with a clear unique selling point.",
      contribution: "Platforming mechanics, physics engine, system integration, custom level editor, frontend and aspects of pose-estimation integration; two teammates also worked on the project.",
      result: "Most Entertaining Hack, NUS Hack&Roll 2026. A one-time hackathon project; current public playability is unconfirmed.",
      poseLibrary: "The interview does not confirm a specific pose-estimation library.",
    },
    {
      name: "Overcooked IRL",
      motivation: "A camp's educational theme was listening; the team wanted children to practise following spoken instructions and working together.",
      mechanism: "Children listen to food orders, make ingredients with Play-Doh, carry them between physical stations, and complete timed cooking activities. Software supports validation and scoring.",
      contribution: "Hong Yu built and deployed the real-time multiplayer platform, including shared state for orders, validation, timers, scoring and facilitator controls. The broader camp was collaborative.",
      result: "Over 80 participants across six concurrent physical game stations. Deployed for the camp; current public availability is unconfirmed.",
    },
    {
      name: "TaskGoblin",
      contribution: "Persistent Telegram message ingestion, idempotent webhook processing, auditable AI detection runs and database-backed state transitions. AI-detected project events require human confirmation before tasks are updated.",
    },
    {
      name: "L.A.R.P.",
      contribution: "Interactive document dependency graph, human-in-the-loop amendment workflow, impact prioritisation, version comparisons and side-by-side AI-generated diffs.",
    },
    {
      name: "Atelier",
      contribution: "Concurrent specialist-agent tool workflows, persistent design revisions and interactive 3D architectural visualisation. It is not a certified architectural or engineering assessment.",
    },
    {
      name: "AirMouse",
      contribution: "Gyroscope and accelerometer input, WebSocket rooms using Cloudflare Workers and Durable Objects, multiplayer game state and player coordination.",
    },
  ],
} as const;
