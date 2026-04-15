import { Incident, IncidentStatus } from "../incidentTypes";

export type IncidentDetailsProps = {
  incident: Incident | null;
  onClose: () => void;
  onStatusChange: (id: string, status: IncidentStatus) => void;
};