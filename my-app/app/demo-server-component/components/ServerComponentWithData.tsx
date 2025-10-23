// Server Component that fetches data directly
// This simulates fetching data from a database or API

async function getServerData() {
  // Simulate database/API call
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    users: [
      { id: 1, name: "Alice Johnson", role: "Admin", lastLogin: "2024-01-15" },
      { id: 2, name: "Bob Smith", role: "User", lastLogin: "2024-01-14" },
      {
        id: 3,
        name: "Carol Davis",
        role: "Moderator",
        lastLogin: "2024-01-13",
      },
    ],
    stats: {
      totalUsers: 3,
      activeUsers: 2,
      serverLoad: "45%",
    },
    fetchedAt: new Date().toISOString(),
  };
}

export default async function ServerComponentWithData() {
  // This data fetching happens on the server
  const data = await getServerData();

  return (
    <div className="space-y-4">
      <div className="bg-green-50 border border-green-200 rounded-md p-3">
        <h4 className="font-semibold text-green-900 mb-2">
          Server Data Fetching
        </h4>
        <div className="text-sm text-green-700">
          <p>
            <strong>Fetched at:</strong>{" "}
            {new Date(data.fetchedAt).toLocaleString()}
          </p>
          <p>
            <strong>Server Load:</strong> {data.stats.serverLoad}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <h5 className="font-medium text-gray-900">Users (Server-fetched):</h5>
        {data.users.map((user) => (
          <div
            key={user.id}
            className="bg-gray-50 border border-gray-200 rounded-md p-2"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-gray-900">{user.name}</p>
                <p className="text-sm text-gray-600">
                  Last login: {user.lastLogin}
                </p>
              </div>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                {user.role}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
        <strong>Note:</strong> This data was fetched directly on the server
        without any client-side API calls. The component has direct access to
        databases, file systems, and other server resources.
      </div>
    </div>
  );
}
