import { IncidentListProps } from "../incidentProps";
import { formatDate } from "../incidentUtil";
import {
  IncidentListContainer,
  IncidentRowButton,
  IncidentRowId,
  IncidentRowMeta,
  IncidentRowService,
  IncidentRowTime,
  IncidentRowTitle,
  IncidentRowTop,
} from "./IncidentList.styles";
import { SeverityPill, StatusPill } from "styles/shared.styles";

const IncidentList = ({ incidents, selectedId, onSelect }: IncidentListProps) =>
  <IncidentListContainer aria-label="Incidents">
    {incidents.map((incident) => {
      const isSelected = incident.id === selectedId;
      return (
        <li key={incident.id}>
          <IncidentRowButton
            type="button"
            $selected={isSelected}
            aria-current={isSelected ? "true" : undefined}
            onClick={() => onSelect(incident.id)}
          >
            <IncidentRowTop>
              <IncidentRowId>{incident.id}</IncidentRowId>
              <SeverityPill $severity={incident.severity}>{incident.severity}</SeverityPill>
            </IncidentRowTop>
            <IncidentRowTitle>{incident.title}</IncidentRowTitle>
            <IncidentRowMeta>
              <StatusPill $status={incident.status}>{incident.status}</StatusPill>
              <IncidentRowService>{incident.service}</IncidentRowService>
              <IncidentRowTime>{formatDate(incident.openedAt)}</IncidentRowTime>
            </IncidentRowMeta>
          </IncidentRowButton>
        </li>
      );
    })}
  </IncidentListContainer>

export default IncidentList;
