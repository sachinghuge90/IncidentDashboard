import { useEffect, useId, useRef } from "react";

import { IncidentDetailsProps } from "./incidentDetailProps";

import { STATUS_OPTIONS } from "./incidentDetailConstant";

import { IncidentStatus } from "components/Incident/incidentTypes";

import { formatDate } from "../incidentUtil";

import {
  DetailActions,
  DetailBody,
  DetailEyebrow,
  DetailFacts,
  DetailHeader,
  DetailPanel,
  DetailPanelEmpty,
  DetailStatusRow,
  DetailTitle,
  HintText,
} from "./IncidentDetail.styles";
import { Select, SeverityPill, UiButton } from "styles/shared.styles";

const IncidentDetail = ({ incident, onClose, onStatusChange }: IncidentDetailsProps) => {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousIncidentId = useRef<string | undefined>(undefined);

  useEffect(() => {
    const id = incident?.id;
    if (id && id !== previousIncidentId.current) {
      closeRef.current?.focus();
    }
    previousIncidentId.current = id;
  }, [incident?.id]);

  if (!incident) {
    return (
      <DetailPanelEmpty aria-label="Incident details">
        <p>Select an incident from the list to view details.</p>
      </DetailPanelEmpty>
    );
  }

  return (
    <DetailPanel aria-labelledby={titleId} aria-label="Incident details">
      <DetailHeader>
        <div>
          <DetailEyebrow>{incident.id}</DetailEyebrow>
          <DetailTitle id={titleId}>{incident.title}</DetailTitle>
        </div>
        <UiButton
          ref={closeRef}
          type="button"
          $subtle
          onClick={onClose}
        >
          Close
        </UiButton>
      </DetailHeader>

      <DetailFacts>
        <div>
          <dt>Service</dt>
          <dd>{incident.service}</dd>
        </div>
        <div>
          <dt>Severity</dt>
          <dd>
            <SeverityPill $severity={incident.severity}>{incident.severity}</SeverityPill>
          </dd>
        </div>
        <div>
          <dt>Opened</dt>
          <dd>{formatDate(incident.openedAt)}</dd>
        </div>
        <div>
          <dt>Last updated</dt>
          <dd>{formatDate(incident.updatedAt)}</dd>
        </div>
      </DetailFacts>

      <DetailBody>
        <h3>Summary</h3>
        <p>{incident.description}</p>
      </DetailBody>

      <DetailActions>
        <label htmlFor="detail-status">Update status</label>
        <DetailStatusRow>
          <Select
            id="detail-status"
            value={incident.status}
            onChange={(e) =>
              onStatusChange(incident.id, e.target.value as IncidentStatus)
            }
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </Select>
          <HintText>
            Status updates are applied locally and reflected immediately in the
            list.
          </HintText>
        </DetailStatusRow>
      </DetailActions>
    </DetailPanel>
  );
}

export default IncidentDetail;
