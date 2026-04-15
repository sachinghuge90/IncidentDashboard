import { FilterValues, Incident } from "./incidentTypes";

export type IncidentListProps = {
  incidents: Incident[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export type IncidentFiltersProps = {
  value: FilterValues;
  services: string[];
  onChange: (next: FilterValues) => void;
};