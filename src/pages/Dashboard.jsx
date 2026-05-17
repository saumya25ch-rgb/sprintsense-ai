import MainLayout from "../layouts/MainLayout"
import StatCard from "../components/StatCard"
import { useEffect, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { AnalysisContext } from "../context/AnalysisContext"
import SprintChart from "../components/SprintChart"
import InsightWidgets from "../components/InsightWidgets"

export default function Dashboard() {

    useEffect(() => {
        fetch("http://localhost:8080/api/health")
        .then((res) => res.text())
        .then((data) => console.log(data));
    }, []);

    const {analysisData} = useContext(AnalysisContext);

    const navigate = useNavigate();

    const blockerCount = analysisData?.blockers?.length || 0;
    const riskCount = analysisData?.risks?.length || 0;
    const actionCount = analysisData?.actionItems?.length || 0;
    const sprintHealth = Math.max(100 - blockerCount * 15 - riskCount * 10, 35);

    if(!analysisData) {
        return (
            <MainLayout>
                <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
                    <h1 className="text-3xl font-bold mb-4">
                        No Sprint Analysis Found
                    </h1>

                    <p className="text-gray-600 mb-6">
                        Upload anad analyze a sprint transcript tp generate AI insights
                    </p>
                </div>
            </MainLayout>
        )
    }

    return (
        <MainLayout>
            <h1 className="text-3xl font-bold mb-8">
                Dashboard
            </h1>

            <button
                onClick={() => {
                    localStorage.removeItem("analysisData");
                    window.location.reload();
                }}
                className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition"
            >
                Clear Analysis
            </button>

            {riskCount >= 2 && (
                <div className="bg-red-100 border border-red-300 text-red-700 rounded-2xl p-5 mb-6">
                    <h2 className="text-xl font-bold mb-2">
                        Critical Sprint Alert
                    </h2>

                    <p>
                        Multiple sprint risks detected. Immediate action is recommended
                    </p>
                </div>
            )}

            <InsightWidgets
                blockerCount={blockerCount}
                riskCount={riskCount}
                sprintHealth={sprintHealth}
            />

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

                {/* Health */}
                <div className="bg-white rounded-2xl shadow sm p-6">
                    <p className="text-gray-500 mb-2">
                        Sprint Health
                    </p>
                    <h2 className="text-4xl font-bold">
                        {sprintHealth}%
                    </h2>
                </div>

               {/* Blockers */}
                <div className="bg-white rounded-2xl shadow sm p-6">
                    <p className="text-gray-500 mb-2">
                        Active Blockers
                    </p>
                    <h2 className="text-4xl font-bold">
                        {blockerCount}
                    </h2>
                </div>

                {/* Risks */}
                <div className="bg-white rounded-2xl shadow sm p-6">
                    <p className="text-gray-500 mb-2">
                        Risks
                    </p>
                    <h2 className="text-4xl font-bold">
                        {riskCount}
                    </h2>
                </div>

                {/* Actions */}
                <div className="bg-white rounded-2xl shadow sm p-6">
                    <p className="text-gray-500 mb-2">
                        Action Items
                    </p>
                    <h2 className="text-4xl font-bold">
                        {actionCount}
                    </h2>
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
                
                <ul className="space-y-3 text-gray-700">
                    <li> Payment API Integration Delayed</li>
                    <li> Frontend blocked by backend dependency</li>
                    <li> Authentication issue unresolved </li>
                    <li> Risk of sprint deadline slipping</li>
                </ul>
            </div>

            {/*Risk Analysis*/}
            <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-4">
                    Risk Analysis
                </h2>
                
                <p className="text-gray-700">
                    Backend dependency delays may impact sprint completion timeline. High priority attention recommended.
                </p>
            </div>
        </MainLayout>
    )
}