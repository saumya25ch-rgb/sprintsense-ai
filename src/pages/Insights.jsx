import MainLayout from "../layouts/MainLayout";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { AnalysisContext } from "../context/AnalysisContext";

export default function Insights() {
    const { analysisData } = useContext(AnalysisContext);

    if (!analysisData) {
        return (
            <MainLayout>
                <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
                    <h1 className="text-3xl font-bold mb-4">
                        No Sprint Insights Yet
                    </h1>

                    <p className="text-gray-600 mb-6">
                        Upload and analyze a sprint transcript to see AI-generated insights here.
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
                    AI Sprint Insights
                </h1>

                <Link
                    to="/upload"
                    className="bg-indigo-50 text-indigo-700 border border-indigo-200 px-4 py-2 rounded-xl text-sm font-medium hover:bg-indigo-100 transition"
                >
                    Re-analyze
                </Link>
            </div>

            {/* Meeting Summary */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">
                    Meeting Summary
                </h2>

                <p className="text-gray-700">
                    {analysisData.summary || "No summary available."}
                </p>
            </div>

            {/* Blockers */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">
                    Active Blockers
                </h2>

                {(analysisData.blockers ?? []).length === 0 ? (
                    <p className="text-gray-500">No blockers identified.</p>
                ) : (
                    <ul className="space-y-3">
                        {(analysisData.blockers ?? []).map((blocker, index) => (
                            <li
                                key={index}
                                className="bg-red-50 border border-red-200 rounded-xl p-4"
                            >
                                {blocker}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* Risks */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">
                    Sprint Risks
                </h2>

                {(analysisData.risks ?? []).length === 0 ? (
                    <p className="text-gray-500">No risks identified.</p>
                ) : (
                    <ul className="space-y-3">
                        {(analysisData.risks ?? []).map((risk, index) => (
                            <li
                                key={index}
                                className="bg-yellow-50 border border-yellow-200 rounded-xl p-4"
                            >
                                {risk}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* AI Recommendations */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">
                    AI Recommendations
                </h2>

                {(analysisData.recommendations ?? []).length === 0 ? (
                    <p className="text-gray-500">No recommendations available.</p>
                ) : (
                    <ul className="space-y-3 text-gray-700">
                        {(analysisData.recommendations ?? []).map((item, index) => (
                            <li
                                key={index}
                                className="bg-green-50 border border-green-200 rounded-xl p-4"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* Action Items */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">
                    Extracted Action Items
                </h2>

                {(analysisData.actionItems ?? []).length === 0 ? (
                    <p className="text-gray-500">No action items extracted.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="border-b">
                                    <th className="text-left py-3">Task</th>
                                    <th className="text-left py-3">Owner</th>
                                    <th className="text-left py-3">Priority</th>
                                </tr>
                            </thead>

                            <tbody>
                                {(analysisData.actionItems ?? []).map((item, index) => (
                                    <tr key={index} className="border-b">
                                        <td className="py-4">{item.task}</td>
                                        <td className="py-4">{item.owner}</td>
                                        <td className="py-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                    item.priority === "High"
                                                        ? "bg-red-100 text-red-600"
                                                        : "bg-yellow-100 text-yellow-700"
                                                }`}
                                            >
                                                {item.priority}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </MainLayout>
    );
}
