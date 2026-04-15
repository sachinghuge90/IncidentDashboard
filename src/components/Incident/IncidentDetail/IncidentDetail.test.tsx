import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import IncidentDetail from "./IncidentDetail";
import type { Incident } from "../incidentTypes";

const incident: Incident = {
  id: "inc-1001",
  title: "Checkout API elevated 5xx rate",
  description: "Error budget burn on checkout-service.",
  status: "open",
  severity: "critical",
  service: "checkout-service",
  openedAt: "2026-04-12T14:05:00Z",
  updatedAt: "2026-04-12T14:22:00Z",
};

describe("IncidentDetail", () => {
  it("renders empty state when no incident is selected", () => {
    render(
      <IncidentDetail
        incident={null}
        onClose={vi.fn()}
        onStatusChange={vi.fn()}
      />,
    );

    expect(
      screen.getByText(/select an incident from the list to view details/i),
    ).toBeInTheDocument();
  });

  it("renders details and supports close + status update", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const onStatusChange = vi.fn();

    render(
      <IncidentDetail
        incident={incident}
        onClose={onClose}
        onStatusChange={onStatusChange}
      />,
    );

    expect(screen.getByText("inc-1001")).toBeInTheDocument();
    expect(screen.getByText(/^checkout-service$/i)).toBeInTheDocument();

    const closeButton = screen.getByRole("button", { name: /close/i });
    await waitFor(() => {
      expect(closeButton).toHaveFocus();
    });

    await user.click(closeButton);
    expect(onClose).toHaveBeenCalledTimes(1);

    await user.selectOptions(screen.getByLabelText(/update status/i), "resolved");
    expect(onStatusChange).toHaveBeenCalledWith("inc-1001", "resolved");
  });
});
