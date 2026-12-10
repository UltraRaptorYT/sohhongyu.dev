import posthog from "posthog-js";

const projectKey =
  process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN || process.env.NEXT_PUBLIC_POSTHOG_KEY;
const configuredHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;
const websiteHosts = new Set(["sohhongyu.dev", "www.sohhongyu.dev"]);
function hostnameOf(host: string | undefined) {
  try {
    return host ? new URL(host).hostname : "";
  } catch {
    return "";
  }
}
const configuredHostname = hostnameOf(configuredHost);
// A PostHog proxy belongs on a dedicated analytics subdomain. Reusing the
// portfolio's apex host can route analytics DNS away from the Next.js site.
const posthogHost = websiteHosts.has(configuredHostname)
  ? "https://us.i.posthog.com"
  : configuredHost || "https://us.i.posthog.com";

if (projectKey) {
  posthog.init(projectKey, {
    api_host: posthogHost,
    defaults: "2026-05-30",
    capture_pageview: "history_change",
    capture_pageleave: true,
    autocapture: false,
    disable_session_recording: true,
    respect_dnt: true,
    person_profiles: "identified_only",
  });
}
