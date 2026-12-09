import { useState } from "react";

import {
    createAuthorization,
    findAgenda,
} from "../services/portabilityService";

import type { AgendaResponse } from "../types/AgendaResponse";

function useBeneficiary() {
    const [agenda, setAgenda] = useState<AgendaResponse[]>([]);
    const [authorizationId, setAuthorizationId] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function searchBeneficiary(beneficiarioId: string) {
        setLoading(true);
        setError("");

        setAgenda([]);
        setAuthorizationId("");

        try {
            const authorization = await createAuthorization({
                beneficiarioId,
            });

            const result = await findAgenda(beneficiarioId);

            setAgenda(result);
            setAuthorizationId(authorization.autorizacaoId);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Não foi possível consultar a agenda.",
            );
        } finally {
            setLoading(false);
        }
    }

    function reset() {
        setAgenda([]);
        setAuthorizationId("");
        setLoading(false);
        setError("");
    }

    return {
        agenda,
        authorizationId,
        loading,
        error,
        searchBeneficiary,
        reset,
    };
}

export default useBeneficiary;
