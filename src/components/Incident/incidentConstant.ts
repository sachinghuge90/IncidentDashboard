import { FilterValues, IncidentSeverity, IncidentStatus } from "./incidentTypes";

export const DEFAULT_FILTERS: FilterValues = {
  search: "",
  status: "all",
  severity: "all",
  service: "all",
};

export const STATUS_OPTIONS: Array<{ value: IncidentStatus | "all"; label: string }> =
  [
    { value: "all", label: "All statuses" },
    { value: "open", label: "Open" },
    { value: "acknowledged", label: "Acknowledged" },
    { value: "resolved", label: "Resolved" },
  ];

export const SEVERITY_OPTIONS: Array<{
  value: IncidentSeverity | "all";
  label: string;
}> = [
    { value: "all", label: "All severities" },
    { value: "critical", label: "Critical" },
    { value: "high", label: "High" },
    { value: "medium", label: "Medium" },
    { value: "low", label: "Low" },
  ];