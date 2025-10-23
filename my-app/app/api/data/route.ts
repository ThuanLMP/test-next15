import { NextResponse } from "next/server";

// Simulate database data
const mockData = {
  users: [
    { id: 1, name: "John Doe", email: "john@example.com", role: "Admin" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User" },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Moderator" },
  ],
  posts: [
    {
      id: 1,
      title: "Getting Started with Next.js",
      content: "Learn the basics of Next.js framework...",
      author: "John Doe",
    },
    {
      id: 2,
      title: "React Server Components",
      content: "Understanding the new React Server Components...",
      author: "Jane Smith",
    },
    {
      id: 3,
      title: "TypeScript Best Practices",
      content: "Tips and tricks for TypeScript development...",
      author: "Bob Johnson",
    },
  ],
  stats: {
    totalUsers: 3,
    totalPosts: 3,
    lastUpdated: new Date().toISOString(),
  },
};

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") || "users";
    const delayMs = parseInt(searchParams.get("delay") || "500");

    await delay(delayMs);

    const data = {
      type,
      data: mockData[type as keyof typeof mockData] || mockData.users,
      timestamp: new Date().toISOString(),
      renderedAt: "server",
    };

    return NextResponse.json(data);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error", message: "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const body = await request.json();

  await delay(300);

  return NextResponse.json({
    success: true,
    message: "Data created successfully",
    data: body,
    timestamp: new Date().toISOString(),
  });
}
