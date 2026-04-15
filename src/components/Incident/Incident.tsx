import { useMemo, useState } from "react";
import { useIncidents } from "hooks/useIncidents";
import ErrorState from "components/ErrorState";
import LoadingState from "components/Loading";
import NoResultFound from "components/NoResultFound";
import { setFailNextIncidentsFetch } from "api/incidentsApi";
import IncidentDetail from "./IncidentDetail";
import IncidentFilters from "./IncidentFilters";
import IncidentList from "./IncidentList/IncidentList";
import { DEFAULT_FILTERS } from "./incidentConstant";
import { FilterValues } from "./incidentTypes";
import { applyFilters } from "./incidentUtil";
import {
    DashboardHeader,
    DashboardHeaderActions,
    DashboardLayout,
    DashboardPanel,
} from "styles/layout.styles";
import { UiButton } from "styles/shared.styles";

const Incident = () => {
    const { incidents, loadState, errorMessage, reload, setStatus } = useIncidents();
    const [filters, setFilters] = useState<FilterValues>(DEFAULT_FILTERS);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const services = useMemo(() => {
        const set = new Set<string>();
        for (const incident of incidents) {
            set.add(incident.service);
        }
        return Array.from(set).sort((a, b) => a.localeCompare(b));
    }, [incidents]);

    const filtered = useMemo(() => applyFilters(incidents, filters), [incidents, filters]);

    const selected = useMemo(
        () => incidents.find((incident) => incident.id === selectedId) ?? null,
        [incidents, selectedId],
    );

    const handleSimulateFailure = () => {
        setFailNextIncidentsFetch(true);
        reload();
    };

    if (loadState === "loading") {
        return <LoadingState message="Loading incidents…" />;
    }

    if (loadState === "error") {
        return <ErrorState message={errorMessage ?? undefined} onRetry={reload} />;
    }

    return (
        <>
            <DashboardHeader>
                <div>
                    <h1>Incident dashboard</h1>
                </div>
                <DashboardHeaderActions>
                    <UiButton type="button" $subtle onClick={reload}>
                        Refresh
                    </UiButton>
                    <UiButton
                        type="button"
                        $subtle
                        onClick={handleSimulateFailure}
                        title="Next load will fail so you can verify the error state"
                    >
                        Simulate load error
                    </UiButton>
                </DashboardHeaderActions>
            </DashboardHeader>

            <DashboardLayout>
                <DashboardPanel aria-label="Incident list and filters">
                    <IncidentFilters value={filters} services={services} onChange={setFilters} />
                    {filtered.length === 0 ? (
                        <NoResultFound title="No incidents match" />
                    ) : (
                        <IncidentList
                            incidents={filtered}
                            selectedId={selectedId}
                            onSelect={setSelectedId}
                        />
                    )}
                </DashboardPanel>
                <IncidentDetail
                    incident={selected}
                    onClose={() => setSelectedId(null)}
                    onStatusChange={setStatus}
                />
            </DashboardLayout>
        </>
    );
};

export default Incident;