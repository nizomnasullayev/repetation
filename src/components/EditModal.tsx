import { useEffect, useState } from "react";
import type { User } from "../types/Types";
import { client } from "../apiclient/apiClient";

type Props = {
    show: boolean;
    user: User | null;
    onClose: () => void;
    onSaved: () => void;
    pushToast: (message: string, kind?: "success" | "danger") => void;
};

export default function EditModal({ show, user, onClose, onSaved, pushToast }: Props) {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [street, setStreet] = useState("");
    const [city, setCity] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (user) {
            setUsername(user.username);
            setEmail(user.email);
            setStreet(user.address.street);
            setCity(user.address.city);
        }
    }, [user]);

    if (!show || !user) return null;

    const save = async () => {
        setSaving(true);
        try {
            await client.put(`/users/${user.id}`, {
                username, email, address: { street, city }
            });
            pushToast("User updated", "success");
            onSaved();
            onClose();
        } catch (err) {
            pushToast("Update failed", "danger");
        } finally { setSaving(false); }
    };

    return (
        <>
            <div className="modal fade show" style={{ display: "block" }} tabIndex={-1}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Edit User</h5>
                            <button type="button" className="btn-close" onClick={onClose}></button>
                        </div>
                        <div className="modal-body">
                            <input className="form-control mb-2" value={username} onChange={e => setUsername(e.target.value)} />
                            <input className="form-control mb-2" value={email} onChange={e => setEmail(e.target.value)} />
                            <input className="form-control mb-2" value={street} onChange={e => setStreet(e.target.value)} />
                            <input className="form-control mb-2" value={city} onChange={e => setCity(e.target.value)} />
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-secondary" onClick={onClose} disabled={saving}>Cancel</button>
                            <button className="btn btn-primary" onClick={save} disabled={saving}>
                                {saving ? <><span className="spinner-border spinner-border-sm me-2"></span>Saving...</> : "Save"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="modal-backdrop fade show"></div>
        </>
    );
}