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

async function handleErrorResponse(
    response: Response,
    fallbackMessage: string,
): Promise<never> {
    try {
        const body = await response.json();

        if (Array.isArray(body.erros) && body.erros.length > 0) {
            throw new Error(body.erros.join(" "));
        }

        if (body.mensagem) {
            throw new Error(body.mensagem);
        }

        if (body.detail) {
            throw new Error(body.detail);
        }
    } catch (err) {
        if (
            err instanceof Error &&
            err.message !== "Unexpected end of JSON input"
        ) {
            throw err;
        }
    }

    const messages: Record<number, string> = {
        409: "Esta chave de idempotência já foi utilizada em outra solicitação.",
        502: "A Central apresentou um erro ao processar a solicitação.",
        503: "A Central está indisponível no momento. Tente novamente.",
    };

    throw new Error(messages[response.status] || fallbackMessage);
}

// Consulta a agenda de parcelas do beneficiário
export async function findAgenda(
    beneficiarioId: string,
): Promise<AgendaResponse[]> {
    const response = await fetch(
        `${API_URL}/beneficiarios/${beneficiarioId}/agenda`,
    );

    if (!response.ok) {
        await handleErrorResponse(
            response,
            "Não foi possível consultar a agenda.",
        );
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
        await handleErrorResponse(
            response,
            "Não foi possível registrar a autorização.",
        );
    }

    return response.json();
}

// Solicita a portabilidade das parcelas selecionadas
export async function requestPortability(
    request: PortabilityRequest,
    idempotencyKey: string,
): Promise<PortabilityResponse> {
    const response = await fetch(
        `${API_URL}/beneficiarios/operacoes-portabilidade`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Idempotency-Key": idempotencyKey,
            },
            body: JSON.stringify(request),
        },
    );

    if (!response.ok) {
        await handleErrorResponse(
            response,
            "Não foi possível solicitar a portabilidade.",
        );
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
        await handleErrorResponse(
            response,
            "Não foi possível consultar o status da portabilidade.",
        );
    }

    return response.json();
}
