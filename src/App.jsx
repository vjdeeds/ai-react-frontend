import { useState } from "react";

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleAsk = async () => {
    setAnswer("");
    // const eventSource = new EventSource(
    //   `http://localhost:8000/stream?q=${question}`
    // );
    const eventSource = new EventSource(
      `http://localhost:5000/api/rag/stream?q=${question}`
    );
    eventSource.onmessage = (e) => {
      setAnswer((prev) => prev + e.data);
    };
    eventSource.onerror = () => {
      eventSource.close();
    };
  };

  const askLLM = async () => {
    if (!question.trim()) return;

    const res = await fetch(
      `http://localhost:8000/ask?q=${encodeURIComponent(question)}`
    );
    const data = await res.json();
    console.log(data);
    setAnswer(data.answer);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-4">Ask Your LLM</h1>
      <input
        type="text"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Enter your question"
        className="p-2 border border-gray-400 rounded w-full max-w-md mb-4"
      />
      <button
        onClick={handleAsk}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Ask
      </button>

      {answer && (
        <div className="mt-6 bg-white p-4 rounded shadow w-full max-w-md">
          <h2 className="font-semibold mb-2">Answer:</h2>
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default App;
