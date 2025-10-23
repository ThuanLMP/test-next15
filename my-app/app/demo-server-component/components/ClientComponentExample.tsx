"use client";

import { useEffect, useState } from "react";

// This is a Client Component - it runs in the browser
export default function ClientComponentExample() {
  const [count, setCount] = useState(0);
  const [clientTime, setClientTime] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setClientTime(new Date().toLocaleString());
  }, []);

  if (!mounted) {
    return <div className="animate-pulse bg-gray-200 h-20 rounded"></div>;
  }

  return (
    <div className="space-y-3">
      <div className="bg-green-50 border border-green-200 rounded-md p-3">
        <h4 className="font-semibold text-green-900 mb-2">
          Client Component Demo
        </h4>
        <div className="text-sm text-green-700 space-y-2">
          <p>
            <strong>Client Time:</strong> {clientTime}
          </p>
          <div className="flex items-center gap-2">
            <span>Count: {count}</span>
            <button
              onClick={() => setCount(count + 1)}
              className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs hover:bg-green-200"
            >
              Increment
            </button>
            <button
              onClick={() => setCount(0)}
              className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs hover:bg-red-200"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
        <strong>Note:</strong> This component runs in the browser and can handle
        user interactions, state management, and browser APIs. It's hydrated on
        the client side.
      </div>
    </div>
  );
}
