import { Incident } from "components/Incident/incidentTypes";

const MOCK_INCIDENTS: Incident[] = [
  {
    id: "inc-1001",
    title: "Checkout API elevated 5xx rate",
    description:
      "Error budget burn on checkout-service. Spikes correlate with deploy window 14:00–14:30 UTC.",
    status: "open",
    severity: "critical",
    service: "checkout-service",
    openedAt: "2026-04-12T14:05:00Z",
    updatedAt: "2026-04-12T14:22:00Z",
  },
  {
    id: "inc-1002",
    title: "Search index lagging behind writes",
    description:
      "Search results stale by up to 15 minutes. Indexing queue depth is above SLO.",
    status: "acknowledged",
    severity: "high",
    service: "search-indexer",
    openedAt: "2026-04-11T09:12:00Z",
    updatedAt: "2026-04-12T08:40:00Z",
  },
  {
    id: "inc-1003",
    title: "CDN cache miss storm in eu-west",
    description:
      "Origin load increased after cache purge. Mitigation: partial rollback of purge job.",
    status: "resolved",
    severity: "medium",
    service: "cdn-edge",
    openedAt: "2026-04-10T18:44:00Z",
    updatedAt: "2026-04-10T21:10:00Z",
  },
  {
    id: "inc-1004",
    title: "Auth latency regression",
    description:
      "p99 login latency doubled. DB connection pool saturation suspected on auth-db primary.",
    status: "open",
    severity: "high",
    service: "auth-service",
    openedAt: "2026-04-12T11:30:00Z",
    updatedAt: "2026-04-12T12:05:00Z",
  },
  {
    id: "inc-1005",
    title: "Webhook delivery retries backing up",
    description:
      "Partner webhooks seeing increased retry counts. Rate limits unchanged; downstream timeouts.",
    status: "acknowledged",
    severity: "low",
    service: "notifications",
    openedAt: "2026-04-09T07:55:00Z",
    updatedAt: "2026-04-11T16:20:00Z",
  },
  {
    id: "inc-1006",
    title: "Reports export job failures",
    description:
      "Scheduled exports failing for large tenants. OOM in worker pods during PDF render.",
    status: "open",
    severity: "medium",
    service: "reports-worker",
    openedAt: "2026-04-12T06:10:00Z",
    updatedAt: "2026-04-12T06:45:00Z",
  },
];

let failNextFetch = false;

/** For demos / manual testing of the error UI. */
export function setFailNextIncidentsFetch(shouldFail: boolean) {
  failNextFetch = shouldFail;
}

function delay(ms: number) {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}

export async function fetchIncidents(): Promise<Incident[]> {
  await delay(650);
  if (failNextFetch) {
    failNextFetch = false;
    throw new Error("Unable to load incidents (simulated failure).");
  }

  return structuredClone(MOCK_INCIDENTS); // 
}
