import type { User } from "../types/Types";

type Props = {
    user: User;
    onEdit: (u: User) => void;
    onDelete: (id: number) => void;
};

export default function UserCard({ user, onEdit, onDelete }: Props) {
    return (
        <div className="card h-100 shadow-sm border-0">
            <div className="card-body d-flex flex-column">
                <h5 className="card-title">{user.username}</h5>
                <p className="card-text text-muted mb-1"><i className="bi bi-envelope"></i> {user.email}</p>
                <small className="text-muted">
                    {user.address.street}, {user.address.city}
                </small>

                <div className="mt-auto d-flex gap-2">
                    <button className="btn btn-sm btn-outline-primary" onClick={() => onEdit(user)}>Edit</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(user.id)}>Delete</button>
                </div>
            </div>
        </div>
    );
}