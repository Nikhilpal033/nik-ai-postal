import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { generateAISummary } from "../../services/aiService";

function AIInsights() {
  const { token } = useAuth();

  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerateSummary = async () => {
    try {
      setLoading(true);

      const response = await generateAISummary(token);

      setSummary(response.data.summary);
    } catch (err) {
      console.error(err);
      alert("Failed to generate AI summary.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow rounded-xl p-6 h-full">
      <h2 className="text-2xl font-semibold mb-4">
        🤖 AI Insights
      </h2>

      <button
        onClick={handleGenerateSummary}
        disabled={loading}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading ? "Generating..." : "Generate AI Summary"}
      </button>

      {summary && (
        <div className="mt-6 bg-gray-50 border rounded-lg p-4 whitespace-pre-wrap">
          {summary}
        </div>
      )}
    </div>
  );
}

export default AIInsights;