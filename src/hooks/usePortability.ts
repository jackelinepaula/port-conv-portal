import { useState } from "react";

import {
    requestPortability,
    findPortabilityStatus,
} from "../services/portabilityService";

import type {
    PortabilityRequest,
    PortabilityStatusResponse,
} from "../types/Portability";

function usePortability() {
    const [protocolo, setProtocolo] = useState("");
    const [status, setStatus] = useState<PortabilityStatusResponse | null>(
        null,
    );
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function request(request: PortabilityRequest) {
        setLoading(true);
        setError("");

        try {
            const response = await requestPortability(request);

            setProtocolo(response.protocolo);
            setStatus(null);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Não foi possível solicitar a portabilidade.",
            );
        } finally {
            setLoading(false);
        }
    }

    async function checkStatus() {
        if (!protocolo) return;

        setLoading(true);
        setError("");

        try {
            const result = await findPortabilityStatus(protocolo);
            setStatus(result);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Não foi possível consultar o status.",
            );
        } finally {
            setLoading(false);
        }
    }

    function reset() {
        setProtocolo("");
        setStatus(null);
        setError("");
    }

    return {
        protocolo,
        status,
        loading,
        error,
        request,
        checkStatus,
        reset,
    };
}

export default usePortability;
