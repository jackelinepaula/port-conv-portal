import { useState } from "react";

import BeneficiaryForm from "./components/BeneficiaryForm";
import AgendaList from "./components/Agenda/AgendaList";
import DestinationAccountForm from "./components/DestinationAccount/DestinationAccountForm";
import PortabilityStatus from "./components/Portability/PortabilityStatus";
import AlertMessage from "./components/common/AlertMessage";

import useBeneficiary from "./hooks/useBeneficiary";
import usePortability from "./hooks/usePortability";

interface DestinationAccount {
    banco: string;
    agencia: string;
    conta: string;
    digito: string;
}

function App() {
    const [beneficiarioId, setBeneficiarioId] = useState("");

    const [selectedInstallments, setSelectedInstallments] = useState<string[]>(
        [],
    );

    const [destinationAccount, setDestinationAccount] =
        useState<DestinationAccount>({
            banco: "",
            agencia: "",
            conta: "",
            digito: "",
        });

    const [formKey, setFormKey] = useState(0);

    const {
        agenda,
        authorizationId,
        loading: beneficiaryLoading,
        error: beneficiaryError,
        searchBeneficiary,
        reset: resetBeneficiary,
    } = useBeneficiary();

    const {
        protocolo,
        status,
        loading: portabilityLoading,
        error: portabilityError,
        request,
        checkStatus,
        reset,
    } = usePortability();

    const isFormLocked = portabilityLoading || Boolean(protocolo);

    function handleSearch(id: string) {
        setBeneficiarioId(id);
        setSelectedInstallments([]);

        setDestinationAccount({
            banco: "",
            agencia: "",
            conta: "",
            digito: "",
        });

        reset();
        searchBeneficiary(id);
    }

    function handleInstallmentSelection(parcelaId: string) {
        if (isFormLocked) return;

        setSelectedInstallments((previous) => {
            if (previous.includes(parcelaId)) {
                return previous.filter((id) => id !== parcelaId);
            }

            return [...previous, parcelaId];
        });
    }

    function handleAccountChange(
        field: keyof DestinationAccount,
        value: string,
    ) {
        if (isFormLocked) return;

        setDestinationAccount((current) => ({
            ...current,
            [field]: value,
        }));
    }

    async function handleRequestPortability(
        event: React.FormEvent<HTMLFormElement>,
    ) {
        event.preventDefault();

        if (isFormLocked || selectedInstallments.length === 0) return;

        await request({
            beneficiarioId,
            parcelasIds: selectedInstallments,
            destinationAccount,
        });
    }

    function handleNewRequest() {
        setBeneficiarioId("");
        setSelectedInstallments([]);

        setDestinationAccount({
            banco: "",
            agencia: "",
            conta: "",
            digito: "",
        });

        resetBeneficiary();
        reset();

        setFormKey((current) => current + 1);
    }

    return (
        <main className="container py-5">
            <div className="row justify-content-center">
                <div className="col-lg-8">
                    <header className="mb-4 d-flex justify-content-between align-items-center">
                        <div>
                            <h1 className="h3">
                                Portal de Portabilidade de Convênio
                            </h1>
                            <p className="text-muted mb-0">
                                Consulte operações, selecione parcelas e
                                solicite a portabilidade dos descontos entre
                                instituições financeiras.
                            </p>
                        </div>

                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={handleNewRequest}
                            disabled={beneficiaryLoading || portabilityLoading}
                        >
                            Limpar tudo
                        </button>
                    </header>

                    {(beneficiaryError || portabilityError) && (
                        <AlertMessage type="danger">
                            {beneficiaryError || portabilityError}
                        </AlertMessage>
                    )}

                    {/* 1. Identificação */}
                    <section className="card shadow-sm mb-4">
                        <div className="card-body">
                            <h2 className="h5 mb-3">
                                1. Identificação do beneficiário
                            </h2>

                            <BeneficiaryForm
                                key={formKey}
                                onSearch={handleSearch}
                                loading={beneficiaryLoading}
                                disabled={isFormLocked}
                            />

                            {authorizationId && (
                                <AlertMessage type="success">
                                    <div className="mb-0">
                                        Autorização registrada com sucesso.
                                        <br />
                                        <small>ID: {authorizationId}</small>
                                    </div>
                                </AlertMessage>
                            )}
                        </div>
                    </section>

                    {/* 2. Agenda */}
                    {authorizationId && (
                        <section className="card shadow-sm mb-4">
                            <div className="card-body">
                                <h2 className="h5 mb-3">
                                    2. Agenda de descontos
                                </h2>

                                <AgendaList
                                    agenda={agenda}
                                    selectedInstallments={selectedInstallments}
                                    onToggle={handleInstallmentSelection}
                                    disabled={isFormLocked}
                                />
                            </div>
                        </section>
                    )}

                    {/* 3. Conta de destino */}
                    {selectedInstallments.length > 0 && (
                        <section className="card shadow-sm mb-4">
                            <div className="card-body">
                                <h2 className="h5 mb-3">3. Conta de destino</h2>

                                <DestinationAccountForm
                                    account={destinationAccount}
                                    onChange={handleAccountChange}
                                    onSubmit={handleRequestPortability}
                                    loading={portabilityLoading}
                                    disabled={isFormLocked}
                                />
                            </div>
                        </section>
                    )}

                    {/* 4. Acompanhamento */}
                    {protocolo && (
                        <PortabilityStatus
                            protocolo={protocolo}
                            status={status}
                            loading={portabilityLoading}
                            onCheckStatus={checkStatus}
                            onNewRequest={handleNewRequest}
                        />
                    )}
                </div>
            </div>
        </main>
    );
}

export default App;
