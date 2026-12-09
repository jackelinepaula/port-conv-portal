import { useState } from "react";

interface Props {
    onSearch: (beneficiarioId: string) => void;
    loading: boolean;
    disabled: boolean;
}

function BeneficiaryForm({ onSearch, loading, disabled }: Props) {
    const [beneficiarioId, setBeneficiarioId] = useState("");
    const [authorized, setAuthorized] = useState(false);

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!beneficiarioId.trim() || !authorized || disabled) return;

        onSearch(beneficiarioId.trim());
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="mb-3">
                <label className="form-label">Código do beneficiário</label>

                <input
                    type="text"
                    className="form-control"
                    placeholder="Ex.: BEN001"
                    value={beneficiarioId}
                    onChange={(event) => setBeneficiarioId(event.target.value)}
                    disabled={disabled || loading}
                    required
                />
            </div>

            <div className="form-check mb-3">
                <input
                    id="authorization"
                    type="checkbox"
                    className="form-check-input"
                    checked={authorized}
                    onChange={(event) => setAuthorized(event.target.checked)}
                    disabled={disabled || loading}
                />

                <label className="form-check-label" htmlFor="authorization">
                    Autorizo a consulta das informações necessárias para
                    realizar a portabilidade.
                </label>
            </div>

            <button
                type="submit"
                className="btn btn-primary"
                disabled={loading || disabled || !authorized}
            >
                {loading ? "Processando..." : "Autorizar e consultar agenda"}
            </button>
        </form>
    );
}

export default BeneficiaryForm;
