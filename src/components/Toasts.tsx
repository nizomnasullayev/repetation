
type ToastObj = { id: string; message: string; kind: "success" | "danger" };

type Props = {
    toasts: ToastObj[];
    removeToast: (id: string) => void;
};

export default function Toasts({ toasts, removeToast }: Props) {
    return (
        <div className="toast-stack">
            {toasts.map(t => (
                <div key={t.id} className={`toast show align-items-center text-bg-${t.kind}`} role="alert" aria-live="assertive" aria-atomic="true" style={{ minWidth: 260, marginBottom: 8 }}>
                    <div className="d-flex">
                        <div className="toast-body">
                            {t.message}
                        </div>
                        <button type="button" className="btn-close btn-close-white me-2 m-auto" onClick={() => removeToast(t.id)}></button>
                    </div>
                </div>
            ))}
        </div>
    );
}