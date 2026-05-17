import { Link, useLocation } from "react-router-dom";
import TopBar from "../components/TopBar";

export default function MainLayout({ children }) {
    const location = useLocation();
    const navItems = [
        { name: "Dashboard", path: "/" },
        { name: "Upload Data", path: "/upload" },
        { name: "AI Insights", path: "/insights" },
        { name: "AI Assistant", path: "/assistant" },
    ];

    return (
  <div className="min-h-screen bg-gray-100 flex flex-col">

    {/* Main Section */}
    <div className="flex flex-1">

      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md p-5">

        <div className="flex items-center gap-2 mb-10">

          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-500 flex items-center justify-center shadow-sm">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-5 h-5 text-white"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M13 2 L4 14 h7 l-1 8 9-12 h-7 z"/>
            </svg>

          </div>

          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
            SprintSense AI
          </h1>

        </div>

        <div className="flex flex-col gap-3">

          {navItems.map((item) => (

            <Link
              key={item.path}
              to={item.path}
              className={`p-3 rounded-lg font-medium transition ${
                location.pathname === item.path
                  ? "bg-gradient-to-r from-indigo-600 to-blue-500 text-white shadow-sm"
                  : "hover:bg-gray-100 text-gray-700"
              }`}
            >
              {item.name}
            </Link>

          ))}

        </div>

      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">

        <TopBar />

        {children}

      </div>

    </div>

    {/* Footer */}
    <footer className="text-center text-gray-400 text-sm py-6">

      Powered by SprintSense AI • Microsoft Hackathon 2026

    </footer>

  </div>
);
}
