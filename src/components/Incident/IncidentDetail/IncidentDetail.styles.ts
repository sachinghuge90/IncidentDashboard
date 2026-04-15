import styled from "styled-components";

import { SurfaceCard } from "styles/shared.styles";

export const DetailPanel = styled(SurfaceCard)`
  padding: 18px;
  min-height: 320px;
`;

export const DetailPanelEmpty = styled(DetailPanel)`
  display: grid;
  place-items: center;
  text-align: center;
  color: #426189;
`;

export const DetailHeader = styled.header`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
  margin-bottom: 16px;
`;

export const DetailEyebrow = styled.p`
  margin: 0 0 6px;
  font-family: "Consolas", "Courier New", monospace;
  font-size: 13px;
  color: #3c5d8c;
`;

export const DetailTitle = styled.h2`
  margin: 0;
  font-size: 22px;
  color: #152540;
`;

export const DetailFacts = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
  margin: 0 0 16px;

  dt {
    font-size: 12px;
    color: #46658e;
    margin-bottom: 4px;
  }

  dd {
    margin: 0;
  }
`;

export const DetailBody = styled.div`
  h3 {
    margin: 0 0 8px;
    font-size: 16px;
  }

  p {
    margin: 0;
    color: #263e61;
  }
`;

export const DetailActions = styled.div`
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid #dbe4f2;

  label {
    display: block;
    margin-bottom: 6px;
    font-size: 13px;
    font-weight: 600;
    color: #2d4f7f;
  }
`;

export const DetailStatusRow = styled.div`
  display: grid;
  gap: 8px;
`;

export const HintText = styled.p`
  margin: 0;
  font-size: 13px;
  color: #58779f;
`;
