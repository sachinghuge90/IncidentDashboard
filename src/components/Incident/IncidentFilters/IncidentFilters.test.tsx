import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import IncidentFilters from "./IncidentFilters";
import type { FilterValues } from "../incidentTypes";

const initialFilters: FilterValues = {
  search: "",
  status: "all",
  severity: "all",
  service: "all",
};

function StatefulFilters({ onChange }: { onChange: (next: FilterValues) => void }) {
  const [value, setValue] = useState<FilterValues>(initialFilters);

  return (
    <IncidentFilters
      value={value}
      services={["auth-service", "checkout-service"]}
      onChange={(next) => {
        setValue(next);
        onChange(next);
      }}
    />
  );
}

describe("IncidentFilters", () => {
  it("updates search text", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<StatefulFilters onChange={onChange} />);

    await user.type(
      screen.getByRole("searchbox", { name: /search by title or id/i }),
      "checkout",
    );

    expect(onChange).toHaveBeenCalled();
    expect(onChange).toHaveBeenLastCalledWith({
      ...initialFilters,
      search: "checkout",
    });
  });

  it("updates status, severity and service", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<StatefulFilters onChange={onChange} />);

    await user.selectOptions(screen.getByLabelText(/status/i), "open");
    expect(onChange).toHaveBeenLastCalledWith({
      ...initialFilters,
      status: "open",
    });

    await user.selectOptions(screen.getByLabelText(/severity/i), "critical");
    expect(onChange).toHaveBeenLastCalledWith({
      ...initialFilters,
      status: "open",
      severity: "critical",
    });

    await user.selectOptions(
      screen.getByLabelText(/service/i),
      "checkout-service",
    );
    expect(onChange).toHaveBeenLastCalledWith({
      ...initialFilters,
      status: "open",
      severity: "critical",
      service: "checkout-service",
    });
  });
});
