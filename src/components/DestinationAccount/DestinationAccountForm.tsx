interface DestinationAccount {
    banco: string;
    agencia: string;
    conta: string;
    digito: string;
}

interface Props {
    account: DestinationAccount;
    onChange: (field: keyof DestinationAccount, value: string) => void;
    onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
    loading: boolean;
    disabled: boolean;
}

function DestinationAccountForm({
    account,
    onChange,
    onSubmit,
    loading,
    disabled,
}: Props) {
    return (
        <form onSubmit={onSubmit}>
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="form-label">Banco</label>

                    <input
                        className="form-control"
                        value={account.banco}
                        onChange={(event) =>
                            onChange("banco", event.target.value)
                        }
                        disabled={disabled}
                        required
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <label className="form-label">Agência</label>

                    <input
                        className="form-control"
                        value={account.agencia}
                        onChange={(event) =>
                            onChange("agencia", event.target.value)
                        }
                        disabled={disabled}
                        required
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <label className="form-label">Conta</label>

                    <input
                        className="form-control"
                        value={account.conta}
                        onChange={(event) =>
                            onChange("conta", event.target.value)
                        }
                        disabled={disabled}
                        required
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <label className="form-label">Dígito</label>

                    <input
                        className="form-control"
                        value={account.digito}
                        onChange={(event) =>
                            onChange("digito", event.target.value)
                        }
                        disabled={disabled}
                        required
                    />
                </div>
            </div>

            <button
                type="submit"
                className="btn btn-primary"
                disabled={loading || disabled}
            >
                {loading
                    ? "Enviando solicitação..."
                    : "Solicitar portabilidade"}
            </button>
        </form>
    );
}

export default DestinationAccountForm;
