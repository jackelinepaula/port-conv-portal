import type { AgendaResponse } from "../../types/AgendaResponse";

interface Props {
    parcela: AgendaResponse;
    selected: boolean;
    onToggle: (parcelaId: string) => void;
    disabled: boolean;
}

function InstallmentItem({ parcela, selected, onToggle, disabled }: Props) {
    return (
        <div className="border rounded p-3 mb-2">
            <div className="d-flex align-items-center gap-3">
                <input
                    type="checkbox"
                    className="form-check-input"
                    checked={selected}
                    onChange={() => onToggle(parcela.parcelaId)}
                    disabled={disabled}
                />

                <div className="flex-grow-1">
                    <strong>Parcela {parcela.parcelaId}</strong>

                    <div className="small text-muted">
                        Convênio: {parcela.convenioId}
                    </div>

                    <div className="small text-muted">
                        Desconto: {parcela.dataDesconto}
                    </div>

                    <div className="small text-muted">
                        Status: {parcela.status}
                    </div>
                </div>

                <strong>
                    {parcela.valor.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                    })}
                </strong>
            </div>
        </div>
    );
}

export default InstallmentItem;
