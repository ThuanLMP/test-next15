import { Suspense } from "react";
import APITest from "./components/APITest";
import CSRDemo from "./components/CSRDemo";
import ISRDemo from "./components/ISRDemo";
import SSGDemo from "./components/SSGDemo";
import SSRDemo from "./components/SSRDemo";

// ISR configuration for this page
export const revalidate = 60; // Revalidate every 60 seconds

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Next.js Rendering Methods Demo
          </h1>
          <p className="text-xl text-gray-600">
            Explore Server-Side Rendering (SSR), Static Site Generation (SSG),
            Client-Side Rendering (CSR), and Incremental Static Regeneration
            (ISR)
          </p>
        </div>

        {/* API Test Component */}
        <div className="mb-8">
          <APITest />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* SSR Demo */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
              <h2 className="text-2xl font-semibold text-gray-900">
                Server-Side Rendering (SSR)
              </h2>
            </div>
            <p className="text-gray-600 mb-4">
              Rendered on the server for each request. Data is fetched at
              request time.
            </p>
            <Suspense
              fallback={
                <div className="animate-pulse bg-gray-200 h-32 rounded"></div>
              }
            >
              <SSRDemo />
            </Suspense>
          </div>

          {/* SSG Demo */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
              <h2 className="text-2xl font-semibold text-gray-900">
                Static Site Generation (SSG)
              </h2>
            </div>
            <p className="text-gray-600 mb-4">
              Pre-rendered at build time. Fastest loading, but data is static.
            </p>
            <SSGDemo />
          </div>

          {/* CSR Demo */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-purple-500 rounded-full mr-3"></div>
              <h2 className="text-2xl font-semibold text-gray-900">
                Client-Side Rendering (CSR)
              </h2>
            </div>
            <p className="text-gray-600 mb-4">
              Rendered in the browser. Data is fetched after the page loads.
            </p>
            <CSRDemo />
          </div>

          {/* ISR Demo */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-orange-500 rounded-full mr-3"></div>
              <h2 className="text-2xl font-semibold text-gray-900">
                Incremental Static Regeneration (ISR)
              </h2>
            </div>
            <p className="text-gray-600 mb-4">
              Static generation with periodic revalidation. Best of both worlds.
            </p>
            <ISRDemo />
          </div>
        </div>

        {/* Real ISR Demo Link */}
        <div className="mt-8 bg-orange-50 border border-orange-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <div className="w-3 h-3 bg-orange-500 rounded-full mr-3"></div>
            <h2 className="text-xl font-semibold text-gray-900">
              Real ISR Implementation
            </h2>
          </div>
          <p className="text-gray-600 mb-4">
            The ISR demo above is a simulation. For a real ISR implementation
            using Next.js 15 with proper caching, revalidation, and server-side
            rendering, check out the dedicated ISR demo.
          </p>
          <a
            href="/demo-render/isr-demo"
            className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 px-4 py-2 rounded hover:bg-orange-200 transition-colors"
          >
            <span>🚀</span>
            View Real ISR Demo
          </a>
        </div>

        {/* Comparison Table */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Rendering Methods Comparison
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-3 text-left font-semibold">
                    Method
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-semibold">
                    When Rendered
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-semibold">
                    Data Freshness
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-semibold">
                    Performance
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-semibold">
                    Use Cases
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-3 font-medium text-blue-600">
                    SSR
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Every request
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Always fresh
                  </td>
                  <td className="border border-gray-300 px-4 py-3">Slower</td>
                  <td className="border border-gray-300 px-4 py-3">
                    Dynamic content, SEO
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-300 px-4 py-3 font-medium text-green-600">
                    SSG
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Build time
                  </td>
                  <td className="border border-gray-300 px-4 py-3">Static</td>
                  <td className="border border-gray-300 px-4 py-3">Fastest</td>
                  <td className="border border-gray-300 px-4 py-3">
                    Blogs, documentation
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-3 font-medium text-purple-600">
                    CSR
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Client-side
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Fresh after load
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Fast initial, slower data
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Interactive apps
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-300 px-4 py-3 font-medium text-orange-600">
                    ISR
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Build + revalidation
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Periodically fresh
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    Fast with updates
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    E-commerce, news
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
