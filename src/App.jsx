import { BrowserRouter, Routes, Route } from "react-router-dom";

import Assistant from "./pages/Assistant";
import Dashboard from "./pages/Dashboard";
import Insights from "./pages/Insights";
import Upload from "./pages/Upload";
import ErrorBoundary from "./components/ErrorBoundary";

export default function App() {
    return (
        <ErrorBoundary>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/upload" element={<Upload />} />
                    <Route path="/insights" element={<Insights />} />
                    <Route path="/assistant" element={<Assistant />} />
                </Routes>
            </BrowserRouter>
        </ErrorBoundary>
    );
}
