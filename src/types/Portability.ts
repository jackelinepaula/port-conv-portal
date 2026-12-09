export interface PortabilityRequest {
  beneficiarioId: string;
  parcelasIds: string[];
  destinationAccount: {
    banco: string;
    agencia: string;
    conta: string;
    digito: string;
  };
}

export interface PortabilityResponse {
  protocolo: string;
}

export interface PortabilityStatusResponse {
  status: 'CONFIRMADA' | 'REJEITADA';
  motivoRejeicao: string | null;
}