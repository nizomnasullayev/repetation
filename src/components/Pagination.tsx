
type Props = {
    total: number;
    page: number;
    pageSize: number;
    onChange: (p: number) => void;
};

export default function Pagination({ total, page, pageSize, onChange }: Props) {
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const range = Array.from({ length: pages }, (_, i) => i + 1);

    return (
        <nav>
            <ul className="pagination">
                <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                    <button className="page-link" onClick={() => onChange(page - 1)}>Previous</button>
                </li>

                {range.map(p => (
                    <li key={p} className={`page-item ${p === page ? "active" : ""}`}>
                        <button className="page-link" onClick={() => onChange(p)}>{p}</button>
                    </li>
                ))}

                <li className={`page-item ${page === pages ? "disabled" : ""}`}>
                    <button className="page-link" onClick={() => onChange(page + 1)}>Next</button>
                </li>
            </ul>
        </nav>
    );
}