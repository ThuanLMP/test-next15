"use client";

import { useState } from "react";
import ServerComponentNested from "./ServerComponentNested";

// Client Component that contains Server Components
export default function ServerInClientDemo() {
  const [showServerComponent, setShowServerComponent] = useState(false);
  const [count, setCount] = useState(0);

  return (
    <div className="space-y-4">
      <div className="bg-purple-50 border border-purple-200 rounded-md p-3">
        <h4 className="font-semibold text-purple-900 mb-2">
          Server Component in Client Component
        </h4>
        <p className="text-sm text-purple-700">
          This client component can contain server components. Server components
          are rendered on the server and sent as HTML to the client.
        </p>
      </div>

      {/* Client-side interactivity */}
      <div className="bg-white border border-gray-200 rounded-md p-4">
        <h5 className="font-semibold text-gray-900 mb-3">
          Client-side Controls
        </h5>
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => setCount(count + 1)}
            className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm hover:bg-blue-200"
          >
            Count: {count}
          </button>
          <button
            onClick={() => setShowServerComponent(!showServerComponent)}
            className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm hover:bg-green-200"
          >
            {showServerComponent ? "Hide" : "Show"} Server Component
          </button>
        </div>
        <p className="text-sm text-gray-600">
          Client state: {count} | Server component:{" "}
          {showServerComponent ? "Visible" : "Hidden"}
        </p>
      </div>

      {/* Server Component rendered inside Client Component */}
      {showServerComponent && (
        <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
          <h5 className="font-semibold text-gray-900 mb-3">
            Server Component (Rendered on Server)
          </h5>
          <ServerComponentNested />
        </div>
      )}

      <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
        <strong>Note:</strong> Server components can be used inside client
        components. They are rendered on the server and sent as HTML to the
        client, while the client component handles interactivity.
      </div>
    </div>
  );
}
