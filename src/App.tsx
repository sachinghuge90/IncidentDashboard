import Incident from "components/Incident";
import { GlobalStyle } from "./styles/global.styles";
import { DashboardShell } from "./styles/layout.styles";

export default function App() {

  return (
    <DashboardShell>
      <GlobalStyle />
      <Incident />
    </DashboardShell>
  );
}
