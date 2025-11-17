import { useEffect, useMemo, useState } from "react";
import type { User } from "../types/Types";
import { client } from "../apiclient/apiClient";
import Navbar from "./Navbar";
import UserForm from "./UserForm";
import UserCard from "./UserCard";
import Pagination from "./Pagination";
import EditModal from "./EditModal";
import Toasts from "./Toasts";

function App() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [toasts, setToasts] = useState<{ id: string, message: string, kind: "success" | "danger" }[]>([]);
    const [search, setSearch] = useState("");
    const [selectedCities, setSelectedCities] = useState<string[]>([]);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(6);
    const [dark, setDark] = useState(() => localStorage.getItem("dark") === "1");
    const [editUser, setEditUser] = useState<User | null>(null);
    const [showEdit, setShowEdit] = useState(false);

    const load = async () => {
        setLoading(true);
        try { const res = await client.get("/users"); setUsers(res.data); }
        catch { pushToast("Failed to load users", "danger"); }
        finally { setLoading(false); }
    };
    useEffect(() => { load(); }, []);
    useEffect(() => { document.body.classList.toggle("dark", dark); localStorage.setItem("dark", dark ? "1" : "0"); }, [dark]);

    const pushToast = (message: string, kind: "success" | "danger" = "success") => {
        const id = String(Date.now()) + Math.random().toString(36).slice(2, 8);
        setToasts(t => [{ id, message, kind }, ...t]);
        setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 4000);
    };
    const removeToast = (id: string) => setToasts(t => t.filter(x => x.id !== id));

    const handleDelete = async (id: number) => {
        if (!confirm("Delete this user?")) return;
        try { await client.delete(`/users/${id}`); pushToast("User deleted", "success"); load(); }
        catch { pushToast("Delete failed", "danger"); }
    };

    const openEdit = (user: User) => { setEditUser(user); setShowEdit(true); };
    const closeEdit = () => { setShowEdit(false); setEditUser(null); };
    const afterSaved = () => load();

    const cities = useMemo(() => Array.from(new Set(users.map(u => u.address.city))).sort(), [users]);

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return users.filter(u => {
            const matchesName = u.username.toLowerCase().includes(q);
            const matchesCity = selectedCities.length === 0 || selectedCities.includes(u.address.city);
            return matchesName && matchesCity;
        });
    }, [users, search, selectedCities]);

    const total = filtered.length;
    const pages = Math.max(1, Math.ceil(total / pageSize));
    useEffect(() => { if (page > pages) setPage(pages); }, [pages, page]);
    const displayed = useMemo(() => { const start = (page - 1) * pageSize; return filtered.slice(start, start + pageSize); }, [filtered, page, pageSize]);

    return (
        <div>
            <Navbar
                dark={dark} onToggleDark={() => setDark(d => !d)}
                search={search} setSearch={setSearch}
                cities={cities} selectedCities={selectedCities} setSelectedCities={setSelectedCities}
            />

            <div className="container-fluid">
                <div className="row">
                    <aside className="col-md-3 sidebar p-4 bg-white">
                        <UserForm onCreated={load} pushToast={pushToast} />
                        <div className="mt-3">
                            <label className="form-label">Page size</label>
                            <select className="form-select" value={String(pageSize)} onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }}>
                                <option value="3">3</option>
                                <option value="6">6</option>
                                <option value="9">9</option>
                            </select>
                        </div>
                        <div className="mt-4">
                            <button className="btn btn-outline-secondary w-100" onClick={load}>Refresh</button>
                        </div>
                    </aside>

                    <main className="col-md-9 p-4">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h3 className="mb-0">Users</h3>
                            <div className="text-muted">{total} result(s)</div>
                        </div>

                        {loading ? (
                            <div className="d-flex justify-content-center my-5"><div className="spinner-border"></div></div>
                        ) : (
                            <>
                                <div className="row g-3 mb-3">
                                    {displayed.map(u => <div key={u.id} className="col-md-6 col-lg-4">
                                        <UserCard user={u} onEdit={openEdit} onDelete={handleDelete} />
                                    </div>)}
                                </div>
                                <div className="d-flex justify-content-between align-items-center">
                                    <Pagination total={total} page={page} pageSize={pageSize} onChange={p => setPage(p)} />
                                    <small className="text-muted">Page {page} of {pages}</small>
                                </div>
                            </>
                        )}
                    </main>
                </div>
            </div>

            <EditModal show={showEdit} user={editUser} onClose={closeEdit} onSaved={afterSaved} pushToast={pushToast} />
            <Toasts toasts={toasts} removeToast={removeToast} />
        </div>
    );
}

export default App;