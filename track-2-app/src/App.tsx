import { useState } from "react";
import { useAction } from "convex/react";
import { api } from "../convex/_generated/api";

export default function App() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");

  const getAIResponse = useAction(api.aiResponses.getAIResponse);

  const handleSubmit = async () => {
    if (!input) return;
    const aiText = await getAIResponse({ prompt: input });
    setResponse(aiText || "No response");
    setInput("");
  };

  return (
    <div className="p-4 flex flex-col items-center">
      <h1 className="text-xl font-bold mb-4">AI Feature App</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="border p-2 mb-2 w-full max-w-md"
        placeholder="Ask the AI a question..."
      />

      <button
        onClick={handleSubmit}
        className="bg-green-500 text-white p-2 rounded mb-4"
      >
        Get Response
      </button>

      {response && (
        <div className="border p-2 w-full max-w-md rounded bg-gray-100">
          {response}
        </div>
      )}
    </div>
  );
}
