"use client";

import { useState } from "react";
import api from "@/lib/api";

export default function ApiTestPage() {
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function testGetDiaryById(id) {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get(`/diary/${id}`);
      setResponse(res.data);
    } catch (err) {
      setError(err.response?.data || err.message);
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">API Test</h1>
      
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Test Diary Endpoints</h2>
        <div className="space-y-2">
          <button 
            className="btn btn-primary px-4 py-2"
            onClick={() => testGetDiaryById(1)}
            disabled={loading}
          >
            Test Get Diary 1
          </button>
          <button 
            className="btn btn-muted px-4 py-2 ml-2"
            onClick={() => testGetDiaryById("nonexistent")}
            disabled={loading}
          >
            Test Get Non-existent Diary
          </button>
        </div>
      </div>

      {loading && (
        <div className="p-4 bg-blue-50 text-blue-700 rounded">
          Loading...
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded">
          <strong>Error:</strong> {JSON.stringify(error, null, 2)}
        </div>
      )}

      {response && (
        <div className="p-4 bg-green-50 text-green-700 rounded">
          <strong>Success:</strong>
          <pre className="mt-2 text-sm overflow-x-auto">
            {JSON.stringify(response, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}