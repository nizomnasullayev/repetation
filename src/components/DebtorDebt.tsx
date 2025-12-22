import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ApiClient } from "../apiclient/ApiClient";
import type { Debtor } from "./DebtorsTable";

interface Debt {
    debt_id: number;
    amount: number;
    datetime: string;
    status: boolean;
}


const DebtorDebt = () => {
    const { id } = useParams<{ id: string }>();
    const [debts, setDebts] = useState<Debt[]>([]);;
    const [debtor, setDebtor] = useState<Debtor | null>(null);


    useEffect(() => {
        fetchDebtorDebts();
        fetchDebtor()
    }, [id]);

    const fetchDebtorDebts = async () => {
        try {
            const response = await ApiClient.get(`/debtors/${id}/debts`);
            setDebts(response.data);
        } catch (error) {
            console.error("Error fetching debtor debts:", error);
        }
    };

    const fetchDebtor = async () => {
        try {
            const res = await ApiClient.get(`/debtors/${id}`);
            setDebtor(res.data)
        } catch (err) {
            console.error('Error fetching debtor', err)
        }
    }

    return (
        <div className="container mt-4">
            <h2>{debtor?.fullname}</h2>
            <p><strong>Total debt:</strong> {debtor?.total_debt.toLocaleString()}</p>

            <table className="table table-striped mt-4">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Amount</th>
                        <th>Datetime</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {debts.length > 0 && debts.map((db, index) => (
                        <tr key={db.debt_id}>
                            <td>{index + 1}</td>
                            <td>{db.amount.toLocaleString()}</td>
                            <td>{new Date(db.datetime).toLocaleDateString()}</td>
                            <td>{db.status ? "Paid" : "Unpaid"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default DebtorDebt;