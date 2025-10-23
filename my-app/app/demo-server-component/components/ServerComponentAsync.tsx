// Async Server Component with proper loading states
// This demonstrates how server components handle async operations

async function fetchUserData() {
  // Simulate a slow database query
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return {
    profile: {
      name: "John Doe",
      email: "john@example.com",
      joinDate: "2023-06-15",
      lastActive: "2024-01-15",
    },
    activity: [
      { action: "Logged in", timestamp: "2024-01-15 09:30:00" },
      { action: "Updated profile", timestamp: "2024-01-14 14:22:00" },
      { action: "Created project", timestamp: "2024-01-13 16:45:00" },
    ],
    preferences: {
      theme: "dark",
      notifications: true,
      language: "en",
    },
    serverTimestamp: new Date().toISOString(),
  };
}

export default async function ServerComponentAsync() {
  // This async operation happens on the server
  const userData = await fetchUserData();

  return (
    <div className="space-y-4">
      <div className="bg-orange-50 border border-orange-200 rounded-md p-3">
        <h4 className="font-semibold text-orange-900 mb-2">
          Async Server Component
        </h4>
        <div className="text-sm text-orange-700">
          <p>
            <strong>Server processed at:</strong>{" "}
            {new Date(userData.serverTimestamp).toLocaleString()}
          </p>
          <p>
            <strong>Data source:</strong> Simulated database query (1.5s delay)
          </p>
        </div>
      </div>

      {/* User Profile */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h5 className="font-semibold text-gray-900 mb-3">User Profile</h5>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Name</p>
            <p className="font-medium">{userData.profile.name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Email</p>
            <p className="font-medium">{userData.profile.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Join Date</p>
            <p className="font-medium">{userData.profile.joinDate}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Last Active</p>
            <p className="font-medium">{userData.profile.lastActive}</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h5 className="font-semibold text-gray-900 mb-3">Recent Activity</h5>
        <div className="space-y-2">
          {userData.activity.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0"
            >
              <span className="text-sm text-gray-700">{item.action}</span>
              <span className="text-xs text-gray-500">{item.timestamp}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h5 className="font-semibold text-gray-900 mb-3">User Preferences</h5>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-sm text-gray-600">Theme</p>
            <span className="inline-block bg-gray-800 text-white px-2 py-1 rounded text-xs">
              {userData.preferences.theme}
            </span>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">Notifications</p>
            <span
              className={`inline-block px-2 py-1 rounded text-xs ${
                userData.preferences.notifications
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {userData.preferences.notifications ? "Enabled" : "Disabled"}
            </span>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">Language</p>
            <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
              {userData.preferences.language.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
        <strong>Note:</strong> This component demonstrates async server
        components with proper loading states. The data fetching happens on the
        server, and the component waits for completion before rendering.
      </div>
    </div>
  );
}
