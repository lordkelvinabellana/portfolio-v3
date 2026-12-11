import type { PostHog } from "posthog-js";

const projectToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const apiHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;

let client: Promise<PostHog | null> | null = null;

/* PostHog stays out of the first load: instrumentation-client.ts starts it in idle
   time, and the first tracked event starts it sooner. Resolves null when unconfigured. */
export function startAnalytics() {
  client ??=
    projectToken && apiHost
      ? import("posthog-js").then(({ default: posthog }) => {
          posthog.init(projectToken, {
            api_host: apiHost,
            defaults: "2026-01-30",
            capture_exceptions: true,
            debug: process.env.NODE_ENV === "development",
          });
          return posthog;
        })
      : Promise.resolve(null);
  return client;
}

export function capture(event: string, properties?: Record<string, unknown>) {
  startAnalytics()
    .then((posthog) => posthog?.capture(event, properties))
    .catch(() => {});
}
