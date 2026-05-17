import { createContext, useState, useEffect } from "react";

export const AnalysisContext = createContext();

export function AnalysisProvider({children}) {
    const [analysisData, setAnalysisData] = useState(() => {
        const saved = localStorage.getItem("analysisData");
        return saved ? JSON.parse(saved) : null;
    });

    useEffect(() => {
        if(analysisData) {
            localStorage.setItem("analysisData", JSON.stringify(analysisData));
        }
    }, [analysisData]);

    return (
        <AnalysisContext.Provider
            value={{
                analysisData, 
                setAnalysisData
            }}
        >
            {children}
        </AnalysisContext.Provider>
    )
}