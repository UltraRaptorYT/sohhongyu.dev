"use client";

import posthog from "posthog-js";

export function track(event: string, properties?: Record<string, string>) {
  if (
    process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN ||
    process.env.NEXT_PUBLIC_POSTHOG_KEY
  ) {
    posthog.capture(event, properties);
  }
}
