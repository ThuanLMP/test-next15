"use client";

import fetchApi from "@/lib/fetch-api";
import { useState } from "react";

interface DataResponse {
  type: string;
  data: any[];
  timestamp: string;
  renderedAt: string;
}

export default function CSRDemo() {
  const [data, setData] = useState<DataResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetchApi.get<DataResponse>(
        "/api/data?type=posts&delay=800"
      );
      setData(response.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-500">
          CSR Data (Client-side)
        </span>
        <button
          onClick={fetchData}
          disabled={loading}
          className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded hover:bg-purple-200 disabled:opacity-50"
        >
          {loading ? "Loading..." : "Fetch Data"}
        </button>
      </div>

      {loading && (
        <div className="space-y-2">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="animate-pulse bg-gray-200 h-4 rounded"
            ></div>
          ))}
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-3">
          <p className="text-red-600 text-sm">Error: {error}</p>
        </div>
      )}

      {data && (
        <div className="space-y-2">
          {data.data?.map((post: any) => (
            <div
              key={post.id}
              className="bg-purple-50 border border-purple-200 rounded-md p-3"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium text-purple-900">{post.title}</p>
                  <p className="text-sm text-purple-700">
                    {post.content.substring(0, 50)}...
                  </p>
                </div>
                <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                  {post.author}
                </span>
              </div>
            </div>
          ))}
          <div className="text-xs text-gray-500">
            Fetched at:{" "}
            {data.timestamp
              ? new Date(data.timestamp).toLocaleTimeString()
              : ""}
          </div>
        </div>
      )}

      {!data && !loading && !error && (
        <div className="text-center py-4">
          <p className="text-gray-500 text-sm">
            Click "Fetch Data" to load content
          </p>
        </div>
      )}

      <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
        <strong>Note:</strong> This demonstrates pure client-side rendering.
        Data is fetched after the component mounts.
      </div>
    </div>
  );
}
