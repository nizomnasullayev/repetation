import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import App from "./components/App";
import "./index.css";

const root = createRoot(document.getElementById("root")!);
root.render(
    <BrowserRouter>
        <App />
    </BrowserRouter>
);