import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import IncidentList from "./IncidentList";
import type { Incident } from "../incidentTypes";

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
];

describe("IncidentList", () => {
  it("renders incidents and marks selected row", () => {
    const onSelect = vi.fn();

    render(
      <IncidentList incidents={incidents} selectedId="inc-1002" onSelect={onSelect} />,
    );

    expect(screen.getByText("inc-1001")).toBeInTheDocument();
    expect(screen.getByText("inc-1002")).toBeInTheDocument();

    const selectedButton = screen.getByRole("button", {
      name: /search index lagging behind writes/i,
    });
    expect(selectedButton).toHaveAttribute("aria-current", "true");
  });

  it("calls onSelect with the incident id when clicked", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(<IncidentList incidents={incidents} selectedId={null} onSelect={onSelect} />);

    await user.click(
      screen.getByRole("button", { name: /checkout api elevated 5xx rate/i }),
    );

    expect(onSelect).toHaveBeenCalledWith("inc-1001");
  });
});
