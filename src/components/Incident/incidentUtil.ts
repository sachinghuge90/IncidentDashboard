import { FilterValues, Incident } from "./incidentTypes";

function normalizeQuery(q: string) {
  return q.trim().toLowerCase();
}

export function applyFilters(incidents: Incident[], filters: FilterValues) {
  const q = normalizeQuery(filters.search);
  return incidents.filter((inc) => {
    if (filters.status !== "all" && inc.status !== filters.status) {
      return false;
    }
    if (filters.severity !== "all" && inc.severity !== filters.severity) {
      return false;
    }
    if (filters.service !== "all" && inc.service !== filters.service) {
      return false;
    }
    if (!q) return true;
    const inTitle = inc.title.toLowerCase().includes(q);
    const inId = inc.id.toLowerCase().includes(q);
    return inTitle || inId;
  });
}

export function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}
