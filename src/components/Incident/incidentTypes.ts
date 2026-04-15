export type IncidentStatus = "open" | "acknowledged" | "resolved";

export type IncidentSeverity = "critical" | "high" | "medium" | "low";

export type Incident = {
  id: string;
  title: string;
  description: string;
  status: IncidentStatus;
  severity: IncidentSeverity;
  service: string;
  openedAt: string;
  updatedAt: string;
};


export type FilterValues = {
  search: string;
  status: IncidentStatus | "all";
  severity: IncidentSeverity | "all";
  service: string;
};