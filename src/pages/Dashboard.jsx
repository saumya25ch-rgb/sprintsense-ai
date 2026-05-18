import MainLayout from "../layouts/MainLayout";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { AnalysisContext } from "../context/AnalysisContext";
import SprintChart from "../components/SprintChart";

export default function Dashboard() {
    const { analysisData } = useContext(AnalysisContext);

    const blockerCount = analysisData?.blockers?.length || 0;
    const riskCount = analysisData?.risks?.length || 0;
    const actionCount = analysisData?.actionItems?.length || 0;
    const sprintHealth = Math.max(100 - blockerCount * 15 - riskCount * 10, 35);

    if (!analysisData) {
        return (
            <MainLayout>
                <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
                    <h1 className="text-3xl font-bold mb-4">
                        No Sprint Analysis Found
                    </h1>

                    <p className="text-gray-600 mb-6">
                        Upload and analyze a sprint transcript to generate AI insights.
                    </p>

                    <Link
                        to="/upload"
                        className="inline-block bg-gradient-to-r from-indigo-600 to-blue-500 text-white px-6 py-3 rounded-xl font-medium shadow-sm hover:shadow-md hover:opacity-95 transition"
                    >
                        Go to Upload
                    </Link>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">
                    Dashboard
                </h1>

                <button
                    onClick={() => {
                        localStorage.removeItem("analysisData");
                        localStorage.removeItem("transcript");
                        window.location.reload();
                    }}
                    className="bg-red-50 text-red-700 border border-red-200 px-4 py-2 rounded-xl text-sm font-medium hover:bg-red-100 transition"
                >
                    Clear Analysis
                </button>
            </div>

            {riskCount >= 2 && (
                <div className="bg-red-100 border border-red-300 text-red-700 rounded-2xl p-5 mb-6">
                    <h2 className="text-xl font-bold mb-2">
                        Critical Sprint Alert
                    </h2>

                    <p>
                        Multiple sprint risks detected. Immediate action is recommended.
                    </p>
                </div>
            )}

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
                <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md hover:-translate-y-0.5 transition duration-200">
                    <p className="text-gray-500 mb-2">Sprint Score</p>
                    <h2 className="text-4xl font-bold">{sprintHealth}%</h2>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md hover:-translate-y-0.5 transition duration-200">
                    <p className="text-gray-500 mb-2">Active Blockers</p>
                    <h2 className="text-4xl font-bold">{blockerCount}</h2>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md hover:-translate-y-0.5 transition duration-200">
                    <p className="text-gray-500 mb-2">Risks</p>
                    <h2 className="text-4xl font-bold">{riskCount}</h2>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md hover:-translate-y-0.5 transition duration-200">
                    <p className="text-gray-500 mb-2">Action Items</p>
                    <h2 className="text-4xl font-bold">{actionCount}</h2>
                </div>
            </div>

            <SprintChart
                blockers={blockerCount}
                risks={riskCount}
                actionItems={actionCount}
            />

            {/*AI Summary*/}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">
                    AI Sprint Summary
                </h2>

                <p className="text-gray-700">
                    {analysisData.summary || "No summary available for this sprint."}
                </p>
            </div>

            {/*Top Risk*/}
            <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-4">
                    Top Risk
                </h2>

                <p className="text-gray-700">
                    {analysisData.risks?.[0] || "No risks detected in this sprint."}
                </p>
            </div>
        </MainLayout>
    );
}
