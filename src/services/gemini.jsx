import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

async function getDefinition(word) {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-lite",
        contents: `What is the definition of ${word}?. Explain it in a way that is easy to understand and in a 4 or 5 sentences using only words. do not use quotes or any other formatting.`,
    });
    return response.text;
}

async function getDefinitionStream(word, onChunk) {
    const response = await ai.models.generateContentStream({
        model: "gemini-2.5-flash-lite",
        contents: `What is the definition of ${word}?. Explain it in a way that is easy to understand and in a 4 or 5 sentences using only words. do not use quotes or any other formatting.`,
    });

    for await (const chunk of response) {
        if (chunk.text) {
            onChunk(chunk.text);
        }
    }
}

async function generateAsciiArt(word) {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Create an art of the word "${word} rendered in ASCII art". Make it about 5-7 lines tall and centered . Return only the ASCII art, no explanations.`,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating ASCII art:", error);
        return null;
    }
}

export { getDefinition, getDefinitionStream, generateAsciiArt };