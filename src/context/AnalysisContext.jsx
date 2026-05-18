import { createContext, useState, useEffect } from "react";

export const AnalysisContext = createContext();

export function AnalysisProvider({children}) {
    const [analysisData, setAnalysisData] = useState(() => {
        const saved = localStorage.getItem("analysisData");
        return saved ? JSON.parse(saved) : null;
    });

    const [transcript, setTranscript] = useState(() => {
        return localStorage.getItem("transcript") ?? "";
    });

    useEffect(() => {
        if(analysisData) {
            localStorage.setItem("analysisData", JSON.stringify(analysisData));
        }
    }, [analysisData]);

    useEffect(() => {
        localStorage.setItem("transcript", transcript);
    }, [transcript]);

    return (
        <AnalysisContext.Provider
            value={{
                analysisData,
                setAnalysisData,
                transcript,
                setTranscript,
            }}
        >
            {children}
        </AnalysisContext.Provider>
    )
}