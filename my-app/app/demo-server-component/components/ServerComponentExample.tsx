// This is a Server Component - it runs on the server
// Notice: No 'use client' directive

export default function ServerComponentExample() {
  // This runs on the server
  const serverTime = new Date().toLocaleString();
  const serverInfo = {
    nodeVersion: process.version,
    platform: process.platform,
    timestamp: serverTime,
  };

  return (
    <div className="space-y-3">
      <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
        <h4 className="font-semibold text-blue-900 mb-2">
          Server Component Info
        </h4>
        <div className="text-sm text-blue-700 space-y-1">
          <p>
            <strong>Rendered at:</strong> {serverTime}
          </p>
          <p>
            <strong>Node.js Version:</strong> {serverInfo.nodeVersion}
          </p>
          <p>
            <strong>Platform:</strong> {serverInfo.platform}
          </p>
        </div>
      </div>

      <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
        <strong>Note:</strong> This component runs on the server and has access
        to server-side APIs like process.version. The data is fetched on the
        server and sent as HTML to the client.
      </div>
    </div>
  );
}
