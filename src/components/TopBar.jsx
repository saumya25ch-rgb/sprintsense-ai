export default function Topbar() {
  return (
    <div className="bg-white rounded-2xl shadow-sm px-6 py-4 mb-8 flex items-center justify-between">
      
      <div>
        <h1 className="text-2xl font-bold">
          Sprint Intelligence Center
        </h1>

        <p className="text-gray-500 text-sm">
          AI-powered sprint monitoring and insights
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
          AI Active
        </div>

        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-blue-500 text-white flex items-center justify-center font-bold shadow-sm">
          S
        </div>
      </div>
    </div>
  );
}