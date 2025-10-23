import { getStaticData } from "@/lib/static-data";

// This component demonstrates SSG - data is fetched at build time
export default async function SSGDemo() {
  // Simulate static data that would be fetched at build time
  const staticData = await getStaticData();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-500">
          SSG Data (Build time)
        </span>
        <span className="text-xs text-gray-400">
          {staticData.timestamp
            ? new Date(staticData.timestamp).toLocaleTimeString()
            : ""}
        </span>
      </div>

      <div className="space-y-2">
        {staticData.data?.map((post: any) => (
          <div
            key={post.id}
            className="bg-green-50 border border-green-200 rounded-md p-3"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium text-green-900">{post.title}</p>
                <p className="text-sm text-green-700">
                  {post.content.substring(0, 50)}...
                </p>
              </div>
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                {post.author}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
        <strong>Note:</strong> This data was "fetched" at build time and is
        static. Perfect for content that doesn't change often.
      </div>
    </div>
  );
}
