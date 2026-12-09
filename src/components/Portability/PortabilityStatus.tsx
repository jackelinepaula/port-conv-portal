import type { PortabilityStatusResponse } from "../../types/Portability";
import AlertMessage from "../common/AlertMessage";

interface Props {
    protocolo: string;
    status: PortabilityStatusResponse | null;
    loading: boolean;
    onCheckStatus: () => void;
    onNewRequest: () => void;
}

function PortabilityStatus({
    protocolo,
    status,
    loading,
    onCheckStatus,
    onNewRequest,
}: Props) {
    const isFinished = status !== null;

    return (
        <section className="card shadow-sm mb-4">
            <div className="card-body">
                <h2 className="h5 mb-3">4. Acompanhamento</h2>

                <AlertMessage type="info">
                    Solicitação enviada com sucesso.
                    <br />
                    Protocolo: <strong>{protocolo}</strong>
                </AlertMessage>

                {!isFinished && (
                    <>
                        <AlertMessage type="warning">
                            {loading
                                ? "Consultando o processamento da solicitação..."
                                : "Sua solicitação está em processamento."}
                        </AlertMessage>

                        <button
                            type="button"
                            className="btn btn-outline-primary"
                            onClick={onCheckStatus}
                            disabled={loading}
                        >
                            {loading ? "Consultando..." : "Consultar status"}
                        </button>
                    </>
                )}

                {status?.status === "CONFIRMADA" && (
                    <AlertMessage type="success">
                        Portabilidade confirmada!
                    </AlertMessage>
                )}

                {status?.status === "REJEITADA" && (
                    <AlertMessage type="danger">
                        <strong>Portabilidade rejeitada.</strong>
                        <br />
                        Motivo: {status.motivoRejeicao}
                    </AlertMessage>
                )}

                {isFinished && (
                    <button
                        type="button"
                        className="btn btn-primary mt-3"
                        onClick={onNewRequest}
                    >
                        Nova solicitação
                    </button>
                )}
            </div>
        </section>
    );
}

export default PortabilityStatus;
