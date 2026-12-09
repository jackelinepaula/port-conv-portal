interface Props {
    type: 'success' | 'danger' | 'info' | 'warning';
    children: React.ReactNode;
}

function AlertMessage({ type, children }: Props) {
    return (
        <div className={`alert alert-${type}`} role="alert">
            {children}
        </div>
    );
}

export default AlertMessage;