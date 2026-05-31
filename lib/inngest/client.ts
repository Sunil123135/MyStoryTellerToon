import { Inngest } from "inngest";

/**
 * Inngest is the durable job orchestrator. On Netlify it is served from a single
 * Route Handler (app/api/inngest/route.ts in the backend phase); Inngest invokes
 * each step over HTTPS, so long renders survive function timeouts.
 */
export const inngest = new Inngest({ id: "my-story-teller-toon" });
