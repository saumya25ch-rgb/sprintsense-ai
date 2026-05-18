import { Component } from "react";

export default class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, info) {
        console.error("ErrorBoundary caught:", error, info);
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null });
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
                    <div className="bg-white rounded-2xl shadow-sm p-10 max-w-lg text-center">
                        <h1 className="text-2xl font-bold mb-3">
                            Something went wrong
                        </h1>

                        <p className="text-gray-600 mb-6">
                            SprintSense ran into an unexpected error. Try reloading the page — your analysis is saved.
                        </p>

                        {this.state.error?.message && (
                            <pre className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6 text-left text-sm whitespace-pre-wrap overflow-x-auto">
                                {this.state.error.message}
                            </pre>
                        )}

                        <button
                            onClick={() => window.location.reload()}
                            className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white px-6 py-3 rounded-xl font-medium shadow-sm hover:shadow-md hover:opacity-95 transition"
                        >
                            Reload Page
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
