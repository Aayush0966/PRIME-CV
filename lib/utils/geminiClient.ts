export const getGeminiSuggestions = async (prompt: string) => {
  try {
    const response = await fetch('/api/gemini/suggestions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    
    if (!result.success) {
      throw new Error(result.error || 'Failed to get suggestions');
    }

    return result.data;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
