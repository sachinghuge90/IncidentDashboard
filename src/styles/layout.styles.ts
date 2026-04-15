import styled from "styled-components";

import { SurfaceCard } from "./shared.styles";

export const DashboardShell = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 28px 20px 44px;
`;

export const DashboardHeader = styled.header`
  display: flex;
  gap: 20px;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;

  @media (max-width: 960px) {
    flex-direction: column;
  }
`;

export const DashboardHeaderActions = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: flex-end;

  @media (max-width: 960px) {
    width: 100%;
    justify-content: flex-start;
  }
`;

export const DashboardLayout = styled.main`
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 16px;
  align-items: start;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

export const DashboardPanel = styled(SurfaceCard)`
  padding: 16px;
`;
