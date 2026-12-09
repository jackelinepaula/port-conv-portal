import { useEffect, useRef, useState } from "react";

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

    const idempotency = useRef<{
        key: string;
        payload: string;
    } | null>(null);

    const checkingStatus = useRef(false);

    async function request(request: PortabilityRequest) {
        setLoading(true);
        setError("");

        try {
            const payload = JSON.stringify(request);

            if (
                !idempotency.current ||
                idempotency.current.payload !== payload
            ) {
                idempotency.current = {
                    key: crypto.randomUUID(),
                    payload,
                };
            }

            const response = await requestPortability(
                request,
                idempotency.current.key,
            );

            idempotency.current = null;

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
        if (!protocolo || checkingStatus.current) return;

        checkingStatus.current = true;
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
            checkingStatus.current = false;
            setLoading(false);
        }
    }

    useEffect(() => {
        if (!protocolo || status !== null) return;

        const interval = setInterval(async () => {
            if (checkingStatus.current) return;

            checkingStatus.current = true;

            try {
                const result = await findPortabilityStatus(protocolo);
                setStatus(result);
                setError("");
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Não foi possível consultar o status.",
                );
            } finally {
                checkingStatus.current = false;
            }
        }, 2000);

        return () => clearInterval(interval);
    }, [protocolo, status]);

    function reset() {
        setProtocolo("");
        setStatus(null);
        setError("");
        idempotency.current = null;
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
