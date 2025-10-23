// This is now a Server Component with real ISR
// No 'use client' directive - runs on the server

import { unstable_cache } from "next/cache";

// Interface for our data
interface DataResponse {
  type: string;
  data: any[];
  timestamp: string;
  renderedAt: string;
}

// Server-side data fetching with caching
async function getISRData(): Promise<DataResponse> {
  // Simulate database/API call
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    type: "users",
    data: [
      {
        id: 1,
        name: "Alice Johnson",
        email: "alice@example.com",
        role: "Admin",
        status: "online",
      },
      {
        id: 2,
        name: "Bob Smith",
        email: "bob@example.com",
        role: "User",
        status: "offline",
      },
      {
        id: 3,
        name: "Carol Davis",
        email: "carol@example.com",
        role: "Moderator",
        status: "away",
      },
    ],
    timestamp: new Date().toISOString(),
    renderedAt: "server-isr",
  };
}

// Cache the data with ISR
const getCachedISRData = unstable_cache(
  async () => {
    return await getISRData();
  },
  ["isr-data"], // cache key
  { revalidate: 60 } // revalidate every 60 seconds
);

export default async function ISRDemo() {
  // This data is cached and will be revalidated every 60 seconds
  const data = await getCachedISRData();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-500">
            ISR Data (Server-side Cached)
          </span>
          <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded">
            Revalidates every 60s
          </span>
        </div>
      </div>

      {/* ISR Info */}
      <div className="bg-orange-50 border border-orange-200 rounded-md p-3">
        <h4 className="font-semibold text-orange-900 mb-2">ISR Cache Info</h4>
        <div className="text-sm text-orange-700 space-y-1">
          <p>
            <strong>Generated at:</strong>{" "}
            {new Date(data.timestamp).toLocaleString()}
          </p>
          <p>
            <strong>Rendered on:</strong> {data.renderedAt}
          </p>
          <p>
            <strong>Cache Status:</strong> HIT (served from cache)
          </p>
          <p>
            <strong>Next Revalidation:</strong> 60 seconds
          </p>
        </div>
      </div>

      {/* Users List */}
      <div className="space-y-2">
        <h5 className="font-medium text-gray-900">Users (ISR Cached):</h5>
        {data.data?.map((user: any) => (
          <div
            key={user.id}
            className="bg-orange-50 border border-orange-200 rounded-md p-3"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium text-orange-900">{user.name}</p>
                <p className="text-sm text-orange-700">{user.email}</p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    user.status === "online"
                      ? "bg-green-100 text-green-800"
                      : user.status === "away"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {user.status}
                </span>
                <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded">
                  {user.role}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
        <strong>Real ISR Note:</strong> This data is statically generated and
        cached on the server. It will be automatically revalidated every 60
        seconds in the background. Users get fast responses while data stays
        fresh.
      </div>
    </div>
  );
}
