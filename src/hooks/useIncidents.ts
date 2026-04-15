import { useCallback, useEffect, useState } from "react";

import { Incident, IncidentStatus } from "components/Incident/incidentTypes";

import { fetchIncidents } from "../api/incidentsApi";

type LoadState = "idle" | "loading" | "success" | "error";

export function useIncidents() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loadState, setLoadState] = useState<LoadState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoadState("loading");
    setErrorMessage(null);
    try {
      const data = await fetchIncidents();
      setIncidents(data);
      setLoadState("success");
    } catch (e) {
      const message = e instanceof Error ? e.message : "Something went wrong.";
      setErrorMessage(message);
      setLoadState("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const setStatus = useCallback((id: string, status: IncidentStatus) => {
    const now = new Date().toISOString();
    setIncidents((prev) =>
      prev.map((inc) =>
        inc.id === id ? { ...inc, status, updatedAt: now } : inc,
      ),
    );
  }, []);

  return {
    incidents,
    loadState,
    errorMessage,
    reload: load,
    setStatus,
  };
}
