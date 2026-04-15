import styled from "styled-components";

import { interactiveFocus } from "styles/shared.styles";

export const IncidentFiltersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 12px;
  margin-bottom: 16px;
`;

export const FilterField = styled.div`
  label {
    display: block;
    margin-bottom: 6px;
    font-size: 13px;
    font-weight: 600;
    color: #2d4f7f;
  }
`;

export const TextInput = styled.input`
  width: 100%;
  border-radius: 10px;
  border: 1px solid #bfcee6;
  background: #fbfdff;
  color: #1b2a41;
  padding: 10px 12px;
  font-size: 14px;

  &::placeholder {
    color: #7187aa;
  }

  ${interactiveFocus}
`;
