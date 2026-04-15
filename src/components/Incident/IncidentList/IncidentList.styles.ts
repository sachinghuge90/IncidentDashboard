import styled from "styled-components";

import { interactiveFocus } from "styles/shared.styles";

export const IncidentListContainer = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const IncidentRowButton = styled.button<{ $selected: boolean }>`
  width: 100%;
  text-align: left;
  border-radius: 12px;
  border: 1px solid ${({ $selected }) => ($selected ? "#4f88d8" : "#d1ddee")};
  background: linear-gradient(180deg, #fdfefe 0%, #f3f8ff 100%);
  padding: 12px 14px;
  color: inherit;
  cursor: pointer;
  transition: border-color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
  box-shadow: ${({ $selected }) => ($selected ? "0 0 0 2px rgba(79, 136, 216, 0.2)" : "none")};

  &:hover {
    border-color: #8bb2e5;
    box-shadow: 0 6px 18px rgba(48, 85, 138, 0.14);
    transform: translateY(-1px);
  }

  ${interactiveFocus}
`;

export const IncidentRowTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
`;

export const IncidentRowId = styled.span`
  font-family: "Consolas", "Courier New", monospace;
  font-size: 13px;
  color: #3c5d8c;
`;

export const IncidentRowTitle = styled.div`
  font-weight: 700;
  margin-bottom: 8px;
  color: #152540;
`;

export const IncidentRowMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  color: #426189;
  font-size: 13px;
`;

export const IncidentRowService = styled.span`
  padding: 2px 8px;
  border-radius: 999px;
  background: #e9f1ff;
  color: #274a7e;
`;

export const IncidentRowTime = styled.span`
  margin-left: auto;
`;
