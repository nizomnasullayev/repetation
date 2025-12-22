import { Route, Routes } from "react-router-dom";
import DebtorsTable from "./DebtorsTable";
import DebtorDebt from "./DebtorDebt";

function App() {
    return (
        <div className="container mt-4">
            <Routes>
                <Route path="/" element={<DebtorsTable />} />
                <Route path="/debtors/:id" element={<DebtorDebt />} />
            </Routes>
        </div>
    );
}

export default App;