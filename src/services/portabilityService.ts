import type { AgendaResponse } from "../types/AgendaResponse";

import type {
    AuthorizationRequest,
    AuthorizationResponse,
} from "../types/Authorization";

import type {
    PortabilityRequest,
    PortabilityResponse,
    PortabilityStatusResponse,
} from "../types/Portability";

const API_URL = "http://localhost:8080/api";

// Consulta a agenda de parcelas do beneficiário
export async function findAgenda(
    beneficiarioId: string,
): Promise<AgendaResponse[]> {
    const response = await fetch(
        `${API_URL}/beneficiarios/${beneficiarioId}/agenda`,
    );

    if (!response.ok) {
        throw new Error("Não foi possível consultar a agenda.");
    }

    return response.json();
}

// Registra a autorização do beneficiário
export async function createAuthorization(
    request: AuthorizationRequest,
): Promise<AuthorizationResponse> {
    const response = await fetch(`${API_URL}/beneficiarios/autorizacoes`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
    });

    if (!response.ok) {
        throw new Error("Não foi possível registrar a autorização.");
    }

    return response.json();
}

// Solicita a portabilidade das parcelas selecionadas
export async function requestPortability(
    request: PortabilityRequest,
): Promise<PortabilityResponse> {
    const response = await fetch(
        `${API_URL}/beneficiarios/operacoes-portabilidade`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(request),
        },
    );

    if (!response.ok) {
        throw new Error("Não foi possível solicitar a portabilidade.");
    }

    return response.json();
}

// Consulta o status da solicitação pelo protocolo
export async function findPortabilityStatus(
    protocolo: string,
): Promise<PortabilityStatusResponse | null> {
    const response = await fetch(
        `${API_URL}/beneficiarios/operacoes-portabilidade/${protocolo}`,
    );

    // HTTP 204 significa que a operação ainda está pendente
    if (response.status === 204) {
        return null;
    }

    if (!response.ok) {
        throw new Error(
            "Não foi possível consultar o status da portabilidade.",
        );
    }

    return response.json();
}
