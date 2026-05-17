export default function LoadingAnalysis() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
      
      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>

      <h2 className="text-2xl font-bold mb-3">
        Analyzing Sprint Intelligence
      </h2>

      <p className="text-gray-500">
        SprintSense AI is processing meetings, blockers,
        dependencies, and sprint risks...
      </p>
    </div>
  );
}