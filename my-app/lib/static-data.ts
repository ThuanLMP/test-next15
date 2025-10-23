// Simulate static data that would be fetched at build time
export async function getStaticData() {
  // Simulate build-time data fetching
  const staticData = {
    data: [
      {
        id: 1,
        title: "Next.js 15 Features",
        content:
          "Explore the latest features in Next.js 15 including improved performance and developer experience...",
        author: "Next.js Team",
      },
      {
        id: 2,
        title: "React Server Components",
        content:
          "Learn how React Server Components work and how they improve your application performance...",
        author: "React Team",
      },
      {
        id: 3,
        title: "TypeScript Best Practices",
        content:
          "Discover the best practices for using TypeScript in your Next.js applications...",
        author: "TypeScript Team",
      },
    ],
    timestamp: new Date().toISOString(),
    renderedAt: "build-time",
  };

  // Simulate some processing time
  await new Promise((resolve) => setTimeout(resolve, 100));

  return staticData;
}
