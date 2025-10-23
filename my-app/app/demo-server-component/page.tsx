import { Suspense } from "react";
import ClientComponentExample from "./components/ClientComponentExample";
import ServerActionDemo from "./components/ServerActionDemo";
import ServerComponentAsync from "./components/ServerComponentAsync";
import ServerComponentExample from "./components/ServerComponentExample";
import ServerComponentNested from "./components/ServerComponentNested";
import ServerComponentWithData from "./components/ServerComponentWithData";
import ServerInClientDemo from "./components/ServerInClientDemo";

export default function ServerComponentDemo() {
  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            React Server Components Demo
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Explore the power of Server Components in Next.js 15
          </p>
          <div className="bg-blue-100 border border-blue-200 rounded-lg p-4 max-w-4xl mx-auto">
            <p className="text-blue-800 text-sm">
              <strong>Server Components</strong> run on the server and can
              directly access backend resources. They're sent to the browser as
              a serialized stream, reducing the JavaScript bundle size and
              improving performance.
            </p>
          </div>
        </div>

        {/* Theory Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* What are Server Components */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
              <h2 className="text-2xl font-semibold text-gray-900">
                What are Server Components?
              </h2>
            </div>
            <div className="space-y-4 text-gray-700">
              <p>
                <strong>Server Components</strong> are React components that run
                on the server during the build process or at request time. They
                can:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>
                  Access backend resources directly (databases, file systems,
                  APIs)
                </li>
                <li>Keep sensitive data and logic on the server</li>
                <li>Reduce the JavaScript bundle sent to the client</li>
                <li>Improve performance by reducing client-side work</li>
                <li>Enable better SEO and faster initial page loads</li>
              </ul>
            </div>
          </div>

          {/* Benefits */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
              <h2 className="text-2xl font-semibold text-gray-900">
                Key Benefits
              </h2>
            </div>
            <div className="space-y-3">
              <div className="bg-green-50 border border-green-200 rounded-md p-3">
                <h4 className="font-semibold text-green-900">
                  Smaller Bundle Size
                </h4>
                <p className="text-sm text-green-700">
                  Server Components don't increase the client bundle
                </p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
                <h4 className="font-semibold text-blue-900">
                  Direct Data Access
                </h4>
                <p className="text-sm text-blue-700">
                  No need for API calls from the client
                </p>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-md p-3">
                <h4 className="font-semibold text-purple-900">
                  Better Security
                </h4>
                <p className="text-sm text-purple-700">
                  Sensitive operations stay on the server
                </p>
              </div>
              <div className="bg-orange-50 border border-orange-200 rounded-md p-3">
                <h4 className="font-semibold text-orange-900">
                  Improved Performance
                </h4>
                <p className="text-sm text-orange-700">
                  Faster initial page loads and better UX
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Practical Examples */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Practical Examples
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Basic Server Component */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Basic Server Component
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                A simple server component that renders on the server and is sent
                to the client as HTML.
              </p>
              <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                <ServerComponentExample />
              </div>
            </div>

            {/* Server Component with Data */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Server Component with Data
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                Server component that fetches data directly from the server
                without client-side API calls.
              </p>
              <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                <Suspense
                  fallback={
                    <div className="animate-pulse bg-gray-200 h-20 rounded"></div>
                  }
                >
                  <ServerComponentWithData />
                </Suspense>
              </div>
            </div>

            {/* Nested Server Components */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-purple-500 rounded-full mr-3"></div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Nested Server Components
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                Server components can be nested and composed together, with each
                running on the server.
              </p>
              <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                <ServerComponentNested />
              </div>
            </div>

            {/* Async Server Component */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-orange-500 rounded-full mr-3"></div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Async Server Component
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                Server components can be async and handle data fetching with
                proper loading states.
              </p>
              <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                <Suspense
                  fallback={
                    <div className="animate-pulse bg-gray-200 h-24 rounded"></div>
                  }
                >
                  <ServerComponentAsync />
                </Suspense>
              </div>
            </div>
          </div>
        </div>

        {/* Server vs Client Comparison */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Server Components vs Client Components
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-3 text-left font-semibold">
                    Feature
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-blue-600">
                    Server Components
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-green-600">
                    Client Components
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-3 font-medium">
                    Runs on
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Server only
                  </td>
                  <td className="border border-gray-300 px-4 py-3">Browser</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-300 px-4 py-3 font-medium">
                    Bundle size
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Zero impact
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Increases bundle
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-3 font-medium">
                    Data access
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Direct (DB, files, APIs)
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Via API calls
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-300 px-4 py-3 font-medium">
                    Interactivity
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    No event handlers
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Full interactivity
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-3 font-medium">
                    SEO
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Excellent
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Requires hydration
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-300 px-4 py-3 font-medium">
                    Security
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    High (server-side)
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Exposed to client
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Best Practices */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
              <h3 className="text-xl font-semibold text-gray-900">
                When to Use Server Components
              </h3>
            </div>
            <ul className="space-y-2 text-gray-700">
              <li>• Static content that doesn't change often</li>
              <li>• Data fetching from databases or APIs</li>
              <li>• SEO-critical content</li>
              <li>• Components that don't need interactivity</li>
              <li>• Authentication and authorization logic</li>
              <li>• File system operations</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
              <h3 className="text-xl font-semibold text-gray-900">
                When to Use Client Components
              </h3>
            </div>
            <ul className="space-y-2 text-gray-700">
              <li>• Interactive elements (buttons, forms)</li>
              <li>• Event handlers (onClick, onChange)</li>
              <li>• Browser APIs (localStorage, geolocation)</li>
              <li>• State management (useState, useEffect)</li>
              <li>• Third-party libraries that need browser APIs</li>
              <li>• Real-time features (WebSockets, polling)</li>
            </ul>
          </div>
        </div>

        {/* Interactive Demo */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center mb-4">
            <div className="w-3 h-3 bg-purple-500 rounded-full mr-3"></div>
            <h3 className="text-xl font-semibold text-gray-900">
              Interactive Demo
            </h3>
          </div>
          <p className="text-gray-600 mb-4">
            This client component demonstrates interactivity that's not possible
            with server components.
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
            <ClientComponentExample />
          </div>
        </div>

        {/* Server in Client Demo */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center mb-4">
            <div className="w-3 h-3 bg-indigo-500 rounded-full mr-3"></div>
            <h3 className="text-xl font-semibold text-gray-900">
              Server Component in Client Component
            </h3>
          </div>
          <p className="text-gray-600 mb-4">
            Client components can contain server components. Server components
            are rendered on the server and sent as HTML to the client.
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
            <ServerInClientDemo />
          </div>
        </div>

        {/* Server Actions Demo */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center mb-4">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
            <h3 className="text-xl font-semibold text-gray-900">
              Server Actions Demo
            </h3>
          </div>
          <p className="text-gray-600 mb-4">
            Server Actions allow you to run server-side code directly from
            client components. Perfect for form submissions, mutations, and
            server-side logic.
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
            <ServerActionDemo />
          </div>
        </div>
      </div>
    </div>
  );
}
