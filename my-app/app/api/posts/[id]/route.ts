import { NextRequest, NextResponse } from "next/server";

// Simulate posts data
const posts = [
  {
    id: "1",
    title: "Getting Started with Next.js 15",
    content:
      "Learn the fundamentals of Next.js 15 and its new features including improved performance, better developer experience, and enhanced server components.",
    author: "Next.js Team",
    publishedAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "2",
    title: "Understanding Server Components",
    content:
      "Server Components are a new way to build React applications that run on the server, reducing bundle size and improving performance.",
    author: "React Team",
    publishedAt: "2024-01-14T15:30:00Z",
  },
  {
    id: "3",
    title: "ISR Best Practices",
    content:
      "Incremental Static Regeneration allows you to update static content without rebuilding your entire site, perfect for blogs and e-commerce.",
    author: "Vercel Team",
    publishedAt: "2024-01-13T09:15:00Z",
  },
  {
    id: "4",
    title: "TypeScript with Next.js",
    content:
      "TypeScript provides excellent developer experience with Next.js, offering type safety and better IntelliSense for your applications.",
    author: "TypeScript Team",
    publishedAt: "2024-01-12T14:45:00Z",
  },
];

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Simulate some processing time
    await new Promise((resolve) => setTimeout(resolve, 200));

    const post = posts.find((p) => p.id === id);

    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    return NextResponse.json(post);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
