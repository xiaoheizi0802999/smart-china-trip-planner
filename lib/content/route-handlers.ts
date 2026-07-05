import { NextResponse } from "next/server";
import type { ContentType } from "@/lib/content/config";
import { createContentFilters } from "@/lib/content/config";
import { getContentDetail, getContentList } from "@/lib/content/queries";

export function createContentListHandler(type: ContentType) {
  return async function GET(request: Request) {
    const url = new URL(request.url);
    const filters = createContentFilters(Object.fromEntries(url.searchParams.entries()));
    const result = await getContentList(type, filters);

    if (result.error && result.configured) {
      return NextResponse.json({ error: result.error, items: [] }, { status: 500 });
    }

    return NextResponse.json(result);
  };
}

export function createContentDetailHandler(type: ContentType) {
  return async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const result = await getContentDetail(type, slug);

    if (result.error && result.configured) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }
    if (!result.item) {
      return NextResponse.json({ error: "内容不存在", configured: result.configured }, { status: 404 });
    }

    return NextResponse.json(result);
  };
}
