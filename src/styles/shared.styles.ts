import styled, { css } from "styled-components";

import type { IncidentSeverity, IncidentStatus } from "components/Incident/incidentTypes";

// Shared focus ring applied to interactive elements
export const interactiveFocus = css`
  &:focus-visible {
    outline: 3px solid #4f88d8;
    outline-offset: 2px;
  }
`;

// Base card surface reused by panels, states, and detail views
export const SurfaceCard = styled.section`
  background: #ffffff;
  border: 1px solid #d2deef;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(27, 42, 65, 0.08);
`;

export const UiButton = styled.button<{ $subtle?: boolean }>`
  border: 1px solid ${({ $subtle }) => ($subtle ? "#a9bfdc" : "#3f70b8")};
  background: ${({ $subtle }) => ($subtle ? "#ffffff" : "#2f5fa4")};
  color: ${({ $subtle }) => ($subtle ? "#214774" : "#ffffff")};
  font-weight: 700;
  border-radius: 10px;
  padding: 10px 14px;
  cursor: pointer;

  &:hover {
    background: ${({ $subtle }) => ($subtle ? "#f1f6ff" : "#254f8b")};
  }

  ${interactiveFocus}
`;

export const UiState = styled(SurfaceCard)<{ $error?: boolean }>`
  grid-column: 1 / -1;
  padding: 28px;
  text-align: center;
  color: ${({ $error }) => ($error ? "#7d2727" : "#274a7e")};
  border-color: ${({ $error }) => ($error ? "#f0c4c4" : "#d2deef")};
  background: ${({ $error }) => ($error ? "#fff4f4" : "#ffffff")};
`;

export const UiStateTitle = styled.h2`
  margin-top: 0;
  color: #152540;
`;

export const UiSpinner = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 3px solid #d8e4f6;
  border-top-color: #3e73be;
  margin: 0 auto 12px;
  animation: spin 0.9s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

// Shared form control used across Filters and Detail
export const Select = styled.select`
  width: 100%;
  border-radius: 10px;
  border: 1px solid #bfcee6;
  background: #fbfdff;
  color: #1b2a41;
  padding: 10px 12px;
  font-size: 14px;

  ${interactiveFocus}
`;

function severityColors(severity: IncidentSeverity) {
  switch (severity) {
    case "critical": return { bg: "#fee2e2", text: "#8f1d1d" };
    case "high":     return { bg: "#ffedd5", text: "#9a3412" };
    case "medium":   return { bg: "#fef9c3", text: "#854d0e" };
    case "low":      return { bg: "#dcfce7", text: "#166534" };
    default:         return { bg: "#e5e7eb", text: "#374151" };
  }
}

function statusColors(status: IncidentStatus) {
  switch (status) {
    case "open":         return { bg: "#dbeafe", text: "#1e40af" };
    case "acknowledged": return { bg: "#ede9fe", text: "#5b21b6" };
    case "resolved":     return { bg: "#d1fae5", text: "#065f46" };
    default:             return { bg: "#e5e7eb", text: "#374151" };
  }
}

export const SeverityPill = styled.span<{ $severity: IncidentSeverity }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  text-transform: capitalize;
  background: ${({ $severity }) => severityColors($severity).bg};
  color: ${({ $severity }) => severityColors($severity).text};
`;

export const StatusPill = styled.span<{ $status: IncidentStatus }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  text-transform: none;
  background: ${({ $status }) => statusColors($status).bg};
  color: ${({ $status }) => statusColors($status).text};
`;
