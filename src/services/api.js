export const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export const API_ENDPOINTS = {
    analyze: `${API_BASE_URL}/api/ai/analyze`,
    chat: `${API_BASE_URL}/api/ai/chat`,
    health: `${API_BASE_URL}/api/health`,
};
