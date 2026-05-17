import MainLayout from "../layouts/MainLayout";
import { useContext } from "react";
import { AnalysisContext } from "../context/AnalysisContext";

export default function Insights() {
  const { analysisData } = useContext(AnalysisContext);
  
  if(!analysisData) {
    return (
        <MainLayout>
            <div className="text-xl">
                No analysis data found
            </div>
        </MainLayout>
    )
  }

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-8">
        AI Sprint Insights
      </h1>

      {/* Meeting Summary */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">
          Meeting Summary
        </h2>

        <p className="text-gray-700">
            {analysisData.summary}
        </p>
      </div>

      {/* Blockers */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">
          Active Blockers
        </h2>

        <ul className="space-y-3">
            {analysisData.blockers.map((blocker, index) => (
                <li
                    key={index}
                    className="bg-red-50 border border-red-200 rounded-xl p-4"
                >
                    {blocker}
                </li>
            ))}
        </ul>
      </div>

      {/* Risks */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">
            Sprint Risks
        </h2>

        <ul className="space-y-3">
            {analysisData.risks.map((risk, index) => (
                <li
                    key={index}
                    className="bg-yellow-50 border border-yellow-200 rounded-xl p-4"
                >
                    {risk}
                </li>
            ))}
        </ul>
      </div>

      {/* AI Recommendations */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-4">
          AI Recommendations
        </h2>

        <ul className="space-y-3 text-gray-700">
          {analysisData.recommendations.map((item, index) => (
            <li
                key={index}
                className="bg-green-50 border border-green-200 rounded-xl p-4"
            >
                {item}
            </li>
          ))}
        </ul>
      </div>
    

    {/* Action Items */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">
          Extracted Action Items
        </h2>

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
              {analysisData.actionItems.map((item, index) => (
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
      </div>

    </MainLayout>
  );
}