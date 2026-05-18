import MainLayout from "../layouts/MainLayout";
import LoadingAnalysis from "../components/LoadingAnalysis";
import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AnalysisContext } from "../context/AnalysisContext";
import { API_ENDPOINTS } from "../services/api";
import { SAMPLE_TRANSCRIPT } from "../data/sampleTranscript";

export default function Upload() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const { setAnalysisData, transcript, setTranscript } = useContext(AnalysisContext);
    const navigate = useNavigate();

    // Wake the Render free-tier backend up so the first Analyze click is fast.
    useEffect(() => {
        fetch(API_ENDPOINTS.health).catch(() => {});
    }, []);

    const handleFileUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;
        const text = await file.text();
        setTranscript(text);
    };

    const handleAnalyze = async () => {
        setError("");

        if (!transcript.trim()) {
            setError("Please paste a transcript before analyzing.");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(API_ENDPOINTS.analyze, {
                method: "POST",
                headers: { "Content-Type": "text/plain" },
                body: transcript,
            });

            if (!response.ok) {
                const errBody = await response.text();
                throw new Error(`Server returned ${response.status}: ${errBody || response.statusText}`);
            }

            const data = await response.json();
            setAnalysisData(data);
            navigate("/insights");
        } catch (err) {
            console.error(err);
            setError(err.message || "Analyze failed. Check the console.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainLayout>
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">
                    Upload Sprint Data
                </h1>

                <button
                    onClick={() => setTranscript(SAMPLE_TRANSCRIPT)}
                    className="bg-indigo-50 text-indigo-700 border border-indigo-200 px-4 py-2 rounded-xl text-sm font-medium hover:bg-indigo-100 transition"
                >
                    Load Sample Transcript
                </button>
            </div>

            {/* File upload */}
            <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
                <h2 className="text-xl font-semibold mb-4">
                    Upload Transcript File
                </h2>

                <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl p-10 cursor-pointer hover:border-blue-500 transition">
                    <svg viewBox="0 0 24 24" fill="none" className="w-12 h-12 text-gray-400 mb-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="17 8 12 3 7 8"/>
                        <line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>

                    <h3 className="text-lg font-semibold mb-2">
                        Upload Sprint Transcript
                    </h3>

                    <p className="text-gray-500 text-sm">
                        Drag & drop or click to upload .txt file
                    </p>

                    <input
                        type="file"
                        accept=".txt"
                        onChange={handleFileUpload}
                        className="hidden"
                    />
                </label>
                <p className="text-gray-500 text-sm mt-3">
                    Upload a .txt file containing your sprint meeting transcript.
                </p>
            </div>

            {/* Transcript Input */}
            <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
                <h2 className="text-xl font-semibold mb-4">
                    Paste Sprint Meeting Transcript
                </h2>

                <textarea
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                    rows={10}
                    placeholder="Paste sprint meeting transcript here..."
                    className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {/* Analyze Button */}
            <div className="bg-white rounded-2xl shadow-sm p-8">
                <h2 className="text-xl font-semibold mb-4">
                    Analyze Sprint Intelligence
                </h2>

                <p className="text-gray-600 mb-6">
                    SprintSense AI will analyze discussions, blockers, risks, and action items from uploaded sprint data.
                </p>

                <button
                    onClick={handleAnalyze}
                    disabled={loading}
                    className="bg-gradient-to-r from-emerald-600 to-teal-500 text-white px-8 py-4 rounded-xl text-lg font-medium shadow-sm hover:shadow-md hover:opacity-95 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? "Analyzing..." : "Analyze Sprint"}
                </button>

                {error && (
                    <div className="mt-4 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
                        {error}
                    </div>
                )}
            </div>

            {/* Loading */}
            {loading && (
                <div className="mt-8">
                    <LoadingAnalysis />
                </div>
            )}
        </MainLayout>
    );
}
