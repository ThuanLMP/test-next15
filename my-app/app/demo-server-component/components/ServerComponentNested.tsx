// Nested Server Components
// Server components can be composed together

function UserCard({
  user,
}: {
  user: { id: number; name: string; role: string; avatar: string };
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-linear-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
          {user.avatar}
        </div>
        <div>
          <h4 className="font-semibold text-gray-900">{user.name}</h4>
          <p className="text-sm text-gray-600">{user.role}</p>
        </div>
      </div>
    </div>
  );
}

function StatsCard({
  title,
  value,
  color,
}: {
  title: string;
  value: string;
  color: string;
}) {
  return (
    <div className={`${color} border rounded-lg p-3`}>
      <h4 className="font-semibold text-gray-900">{title}</h4>
      <p className="text-2xl font-bold text-gray-700">{value}</p>
    </div>
  );
}

export default function ServerComponentNested() {
  const users = [
    { id: 1, name: "Sarah Wilson", role: "Product Manager", avatar: "S" },
    { id: 2, name: "Mike Chen", role: "Developer", avatar: "M" },
    { id: 3, name: "Emma Brown", role: "Designer", avatar: "E" },
  ];

  const stats = [
    {
      title: "Total Projects",
      value: "24",
      color: "bg-blue-50 border-blue-200",
    },
    {
      title: "Active Users",
      value: "1,234",
      color: "bg-green-50 border-green-200",
    },
    {
      title: "Completion Rate",
      value: "87%",
      color: "bg-purple-50 border-purple-200",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-purple-50 border border-purple-200 rounded-md p-3">
        <h4 className="font-semibold text-purple-900 mb-2">
          Nested Server Components
        </h4>
        <p className="text-sm text-purple-700">
          Multiple server components working together, each rendered on the
          server.
        </p>
      </div>

      {/* Stats Section */}
      <div>
        <h5 className="font-medium text-gray-900 mb-2">Statistics:</h5>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>
      </div>

      {/* Users Section */}
      <div>
        <h5 className="font-medium text-gray-900 mb-2">Team Members:</h5>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      </div>

      <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
        <strong>Note:</strong> Each component (UserCard, StatsCard) is a
        separate server component that renders on the server. They can be
        composed together to build complex UI structures.
      </div>
    </div>
  );
}
