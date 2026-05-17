export default function InsightWidgets({
  blockerCount,
  riskCount,
  sprintHealth,
}) {

  const healthStatus =
    sprintHealth >= 80
      ? "Healthy"
      : sprintHealth >= 60
      ? "Moderate Risk"
      : "Critical";

  const velocity =
    blockerCount <= 1
      ? "High"
      : blockerCount <= 3
      ? "Medium"
      : "Low";

  const confidence =
    Math.max(
      95 - blockerCount * 8 - riskCount * 5,
      60
    );

  return (

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

      {/* Health Status */}
      <div className="bg-white rounded-2xl shadow-sm p-6">

        <p className="text-gray-500 mb-2">
          Sprint Status
        </p>

        <h2 className="text-3xl font-bold">
          {healthStatus}
        </h2>

      </div>

      {/* Velocity */}
      <div className="bg-white rounded-2xl shadow-sm p-6">

        <p className="text-gray-500 mb-2">
          Team Velocity
        </p>

        <h2 className="text-3xl font-bold">
          {velocity}
        </h2>

      </div>

      {/* Confidence */}
      <div className="bg-white rounded-2xl shadow-sm p-6">

        <p className="text-gray-500 mb-2">
          AI Confidence
        </p>

        <h2 className="text-3xl font-bold">
          {confidence}%
        </h2>

      </div>

      {/* Risk Meter */}
      <div className="bg-white rounded-2xl shadow-sm p-6">

        <p className="text-gray-500 mb-2">
          Delivery Risk
        </p>

        <h2 className="text-3xl font-bold">
          {riskCount >= 3
            ? "High"
            : riskCount >= 2
            ? "Medium"
            : "Low"}
        </h2>

      </div>

    </div>
  );
}