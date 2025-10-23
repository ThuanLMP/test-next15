import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js Rendering Methods Demo",
  description: "Explore SSR, SSG, CSR, and ISR in Next.js 15",
};

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      {children}
    </div>
  );
}
