import { useState } from "react";
import { client } from "../apiclient/apiClient";

type Props = {
    onCreated: () => void;
    pushToast: (message: string, kind?: "success" | "danger") => void;
};

export default function UserForm({ onCreated, pushToast }: Props) {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [street, setStreet] = useState("");
    const [city, setCity] = useState("");
    const [loading, setLoading] = useState(false);

    const clear = () => {
        setUsername(""); setEmail(""); setStreet(""); setCity("");
    };

    const createUser = async () => {
        if (!username || !email) {
            pushToast("Username and email are required", "danger");
            return;
        }
        setLoading(true);
        try {
            await client.post("/users", {
                username, email, address: { street, city }
            });
            pushToast("User created", "success");
            clear();
            onCreated();
        } catch (err) {
            pushToast("Create failed", "danger");
        } finally { setLoading(false); }
    };

    return (
        <div className="card p-3 mb-4 shadow-sm">
            <h5 className="mb-3">Add New User</h5>

            <div className="row g-2">
                <div className="col-md-6">
                    <input className="form-control" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
                </div>
                <div className="col-md-6">
                    <input className="form-control" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <div className="col-md-6">
                    <input className="form-control" placeholder="Street" value={street} onChange={e => setStreet(e.target.value)} />
                </div>
                <div className="col-md-6">
                    <input className="form-control" placeholder="City" value={city} onChange={e => setCity(e.target.value)} />
                </div>
            </div>

            <div className="mt-3 d-flex gap-2">
                <button className="btn btn-primary" onClick={createUser} disabled={loading}>
                    {loading ? (<><span className="spinner-border spinner-border-sm me-2"></span> Creating...</>) : "Create"}
                </button>
                <button className="btn btn-secondary" onClick={clear} disabled={loading}>Clear</button>
            </div>
        </div>
    );
}