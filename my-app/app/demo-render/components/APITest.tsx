"use client";

import fetchApi from "@/lib/fetch-api";
import { useState } from "react";

export default function APITest() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const testAPI = async () => {
    try {
      setLoading(true);
      setError(null);

      // Test basic API
      const response = await fetchApi.get("/api/test");
      setResult(response);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const testDataAPI = async () => {
    try {
      setLoading(true);
      setError(null);

      // Test data API
      const response = await fetchApi.get("/api/data?type=users&delay=100");
      setResult(response);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
      <h3 className="font-semibold text-yellow-900 mb-3">API Debug Test</h3>

      <div className="space-y-2 mb-4">
        <button
          onClick={testAPI}
          disabled={loading}
          className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded hover:bg-yellow-200 disabled:opacity-50 mr-2"
        >
          {loading ? "Testing..." : "Test Basic API"}
        </button>

        <button
          onClick={testDataAPI}
          disabled={loading}
          className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded hover:bg-yellow-200 disabled:opacity-50"
        >
          {loading ? "Testing..." : "Test Data API"}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-2 mb-2">
          <p className="text-red-600 text-sm">Error: {error}</p>
        </div>
      )}

      {result && (
        <div className="bg-green-50 border border-green-200 rounded-md p-2">
          <p className="text-green-600 text-sm font-medium">Success!</p>
          <pre className="text-xs text-green-700 mt-1 overflow-auto">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
