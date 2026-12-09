import type { AgendaResponse } from "../../types/AgendaResponse";
import InstallmentItem from "./InstallmentItem";

interface Props {
    agenda: AgendaResponse[];
    selectedInstallments: string[];
    onToggle: (parcelaId: string) => void;
    disabled: boolean;
}

function AgendaList({
    agenda,
    selectedInstallments,
    onToggle,
    disabled,
}: Props) {
    const selectedTotal = agenda
        .filter((parcela) => selectedInstallments.includes(parcela.parcelaId))
        .reduce((total, parcela) => total + parcela.valor, 0);

    if (agenda.length === 0) {
        return (
            <p className="text-muted mb-0">
                Nenhuma parcela encontrada para este beneficiário.
            </p>
        );
    }

    return (
        <>
            <p className="text-muted">
                Selecione as parcelas que deseja incluir na portabilidade.
            </p>

            {agenda.map((parcela) => (
                <InstallmentItem
                    key={parcela.parcelaId}
                    parcela={parcela}
                    selected={selectedInstallments.includes(parcela.parcelaId)}
                    onToggle={onToggle}
                    disabled={disabled}
                />
            ))}

            <div className="mt-3">
                <strong>
                    Parcelas selecionadas: {selectedInstallments.length}
                </strong>

                <div>
                    Valor total:{" "}
                    {selectedTotal.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                    })}
                </div>
            </div>
        </>
    );
}

export default AgendaList;
