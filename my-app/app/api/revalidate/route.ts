import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const tag = searchParams.get("tag");
    const path = searchParams.get("path");

    if (tag) {
      // Revalidate by cache tag
      revalidateTag(tag);
      return NextResponse.json({
        revalidated: true,
        tag,
        now: Date.now(),
        message: `Cache tag "${tag}" has been revalidated`,
      });
    }

    if (path) {
      // Revalidate by path
      revalidatePath(path);
      return NextResponse.json({
        revalidated: true,
        path,
        now: Date.now(),
        message: `Path "${path}" has been revalidated`,
      });
    }

    // Revalidate ISR demo page by default
    revalidatePath("/demo-render/isr-demo");
    return NextResponse.json({
      revalidated: true,
      path: "/demo-render/isr-demo",
      now: Date.now(),
      message: "ISR demo page has been revalidated",
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to revalidate",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Revalidation API",
    usage: {
      "POST /api/revalidate": "Revalidate ISR demo page",
      "POST /api/revalidate?tag=cache-tag": "Revalidate by cache tag",
      "POST /api/revalidate?path=/path": "Revalidate by path",
    },
    examples: [
      "curl -X POST http://localhost:3000/api/revalidate",
      "curl -X POST http://localhost:3000/api/revalidate?tag=users",
      "curl -X POST http://localhost:3000/api/revalidate?path=/demo-render/isr-demo",
    ],
  });
}
