import posthog from "posthog-js";

const projectKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (projectKey) {
  posthog.init(projectKey, {
    api_host:
      process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
    defaults: "2026-05-30",
    capture_pageview: "history_change",
    capture_pageleave: true,
    autocapture: false,
    disable_session_recording: true,
    respect_dnt: true,
    person_profiles: "identified_only",
  });
}
