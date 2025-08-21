import fetch from 'node-fetch';

export async function askLLM(question, code) {

    const prompt = `You are a coding assistant.
                    Answer the following coding question clearly.
                    Provide explanation + working code.
                    Question : ${question}
                    Code : ${code || "N/A"}`;


    try {
        const response = await fetch ("http://localhost:11434/api/generate", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                module: "codellama",
                prompt,
                stream: false,
            }),
        });
        const data = await response.json();
        return data.response; 

    } catch (error) {
        console.error("LLM service error", error);
        throw error;
    }


}

