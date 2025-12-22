import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ApiClient } from "../apiclient/ApiClient";
import DebtorForm from "./DebtorForm";

export interface Debtor {
    debtor_id: number;
    fullname: string;
    phone_number: string;
    total_debt: number;
}

type DebtorCreate = {
    fullname: string;
    phone_number: string;
};

const DebtorsTable = () => {
    const [debtors, setDebtors] = useState<Debtor[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetchDebtors();
    }, []);

    const fetchDebtors = async () => {
        try {
            const response = await ApiClient.get("/debtors");
            setDebtors(response.data);
        } catch (error) {
            console.error("Error fetching debtors:", error);
        }
    };

    const handleCreateDebtor = async (newDebtor: DebtorCreate) => {
        try {
            await ApiClient.post("/debtors", newDebtor);
            fetchDebtors();
            setIsModalOpen(false);
        } catch (error) {
            console.error("Error creating debtor:", error);
        }
    };

    const total_debt = () => {
        return debtors.reduce((sum, debtor) => sum + debtor.total_debt, 0);
    };

    return (
        <div className="debt-management">
            <header className="header bg-primary text-white p-4 rounded">
                <h1>Debt Management</h1>
                <p>Track and manage all debtor accounts</p>
                <div className="stats d-flex justify-content-between">
                    <div className="stat">
                        <h4>Total Debtors</h4>
                        <span className="badge bg-light-blue">{debtors.length}</span>
                    </div>
                    <div className="stat">
                        <h4>Total Debt</h4>
                        <span className="badge bg-danger">{total_debt()}</span>
                    </div>
                    <button className="btn btn-light" onClick={() => setIsModalOpen(true)}>+ Add Debtor</button>
                </div>
            </header>

            <main className="table-wrapper mt-4 p-4 bg-white rounded shadow">
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Debtor</th>
                            <th>Contact</th>
                            <th>Total Debt</th>
                        </tr>
                    </thead>
                    <tbody>
                        {debtors.map((debtor) => (
                            <tr
                                key={debtor.debtor_id}
                                onClick={() => navigate(`/debtors/${debtor.debtor_id}`)}
                                style={{ cursor: "pointer" }}
                            >
                                <td>
                                    <div className="d-flex align-items-center">
                                        <span className="avatar bg-purple text-white">{debtor.fullname[0]}</span>
                                        <span>{debtor.fullname}</span>
                                    </div>
                                </td>
                                <td><i className="bi bi-telephone"></i> {debtor.phone_number}</td>
                                <td>
                                    <span
                                        className={`badge ${
                                            debtor.total_debt > 0 ? "bg-danger" : "bg-success"
                                        }`}
                                    >
                                        ${debtor.total_debt.toLocaleString()}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </main>

            <DebtorForm
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleCreateDebtor}
            />
        </div>
    );
};

export default DebtorsTable;