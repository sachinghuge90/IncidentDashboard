import { describe, expect, it } from "vitest";

import { applyFilters, formatDate } from "./incidentUtil";
import type { FilterValues, Incident } from "./incidentTypes";

const baseFilters: FilterValues = {
  search: "",
  status: "all",
  severity: "all",
  service: "all",
};

const incidents: Incident[] = [
  {
    id: "inc-1001",
    title: "Checkout API elevated 5xx rate",
    description: "...",
    status: "open",
    severity: "critical",
    service: "checkout-service",
    openedAt: "2026-04-12T14:05:00Z",
    updatedAt: "2026-04-12T14:22:00Z",
  },
  {
    id: "inc-1002",
    title: "Search index lagging behind writes",
    description: "...",
    status: "acknowledged",
    severity: "high",
    service: "search-indexer",
    openedAt: "2026-04-11T09:12:00Z",
    updatedAt: "2026-04-12T08:40:00Z",
  },
  {
    id: "inc-1003",
    title: "CDN cache miss storm in eu-west",
    description: "...",
    status: "resolved",
    severity: "medium",
    service: "cdn-edge",
    openedAt: "2026-04-10T18:44:00Z",
    updatedAt: "2026-04-10T21:10:00Z",
  },
];

describe("applyFilters", () => {
  it("returns all incidents when all filters are broad", () => {
    const result = applyFilters(incidents, baseFilters);
    expect(result).toHaveLength(3);
  });

  it("filters by status", () => {
    const result = applyFilters(incidents, { ...baseFilters, status: "open" });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("inc-1001");
  });

  it("filters by severity", () => {
    const result = applyFilters(incidents, {
      ...baseFilters,
      severity: "high",
    });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("inc-1002");
  });

  it("filters by service", () => {
    const result = applyFilters(incidents, {
      ...baseFilters,
      service: "cdn-edge",
    });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("inc-1003");
  });

  it("matches search against title and id and ignores surrounding spaces", () => {
    const byTitle = applyFilters(incidents, {
      ...baseFilters,
      search: "  checkout  ",
    });
    const byId = applyFilters(incidents, {
      ...baseFilters,
      search: "INC-1003",
    });

    expect(byTitle).toHaveLength(1);
    expect(byTitle[0].id).toBe("inc-1001");
    expect(byId).toHaveLength(1);
    expect(byId[0].id).toBe("inc-1003");
  });

  it("combines all filters", () => {
    const result = applyFilters(incidents, {
      search: "search",
      status: "acknowledged",
      severity: "high",
      service: "search-indexer",
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("inc-1002");
  });
});

describe("formatDate", () => {
  it("formats a valid ISO date string", () => {
    const result = formatDate("2026-04-12T14:05:00Z");
    expect(result).toBeTypeOf("string");
    expect(result.length).toBeGreaterThan(0);
  });

  it("returns the raw input when date parsing/formatting fails", () => {
    const invalid = "not-a-real-date";
    expect(formatDate(invalid)).toBe(invalid);
  });
});
