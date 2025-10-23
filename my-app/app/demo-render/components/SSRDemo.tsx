"use client";

import fetchApi from "@/lib/fetch-api";
import { useEffect, useState } from "react";

interface DataResponse {
  type: string;
  data: any[];
  timestamp: string;
  renderedAt: string;
}

export default function SSRDemo() {
  const [data, setData] = useState<DataResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetchApi.get<DataResponse>(
          "/api/data?type=users&delay=1000"
        );
        setData(response.data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-500">
            Loading SSR data...
          </span>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
        </div>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="animate-pulse bg-gray-200 h-4 rounded"
            ></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-md p-3">
        <p className="text-red-600 text-sm">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-500">
          SSR Data (Client-side fetch)
        </span>
        <span className="text-xs text-gray-400">
          {data?.timestamp ? new Date(data.timestamp).toLocaleTimeString() : ""}
        </span>
      </div>

      <div className="space-y-2">
        {data?.data?.map((user: any) => (
          <div
            key={user.id}
            className="bg-blue-50 border border-blue-200 rounded-md p-3"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium text-blue-900">{user.name}</p>
                <p className="text-sm text-blue-700">{user.email}</p>
              </div>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                {user.role}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
        <strong>Note:</strong> This simulates SSR by fetching data on the client
        side. In real SSR, this would be fetched on the server.
      </div>
    </div>
  );
}
