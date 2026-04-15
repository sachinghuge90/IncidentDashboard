import { useCallback } from "react";

import { FilterValues } from "../incidentTypes";
import { SEVERITY_OPTIONS, STATUS_OPTIONS } from "../incidentConstant";
import { IncidentFiltersProps } from "../incidentProps";
import {
  FilterField,
  IncidentFiltersGrid,
  TextInput,
} from "./IncidentFilters.styles";
import { Select } from "styles/shared.styles";

const IncidentFilters = ({ value, services, onChange }: IncidentFiltersProps) => {
  const onFilterStatusChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      onChange({
        ...value,
        status: e.target.value as FilterValues["status"],
      });
    },
    [onChange, value],
  );

  return (
    <IncidentFiltersGrid role="search" aria-label="Filter incidents">
      <FilterField>
        <label htmlFor="incident-search">Search by title or ID</label>
        <TextInput
          id="incident-search"
          type="search"
          autoComplete="off"
          placeholder="e.g. checkout or inc-1001"
          value={value.search}
          onChange={(e) => onChange({ ...value, search: e.target.value })}
        />
      </FilterField>
      <FilterField>
        <label htmlFor="filter-status">Status</label>
        <Select
          id="filter-status"
          value={value.status}
          onChange={onFilterStatusChange}
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Select>
      </FilterField>
      <FilterField>
        <label htmlFor="filter-severity">Severity</label>
        <Select
          id="filter-severity"
          value={value.severity}
          onChange={(e) =>
            onChange({
              ...value,
              severity: e.target.value as FilterValues["severity"],
            })
          }
        >
          {SEVERITY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Select>
      </FilterField>
      <FilterField>
        <label htmlFor="filter-service">Service</label>
        <Select
          id="filter-service"
          value={value.service}
          onChange={(e) =>
            onChange({
              ...value,
              service: e.target.value,
            })
          }
        >
          <option value="all">All services</option>
          {services.map((svc) => (
            <option key={svc} value={svc}>
              {svc}
            </option>
          ))}
        </Select>
      </FilterField>
    </IncidentFiltersGrid>
  );
};

export default IncidentFilters;
