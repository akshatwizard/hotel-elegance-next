import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { API_BASE } from "@/lib/config";

// The admin calls this after an edit, so visitors see it now rather than when
// the hourly refresh comes round. Anyone can call this address, so it asks the
// backend whether something really changed, and otherwise does nothing.
export const dynamic = "force-dynamic";

const RECENT_SECONDS = 120;

export async function POST() {
  let changedAgo = null;
  try {
    const res = await fetch(`${API_BASE}/content-changed`, {
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    if (res.ok) changedAgo = (await res.json()).seconds_ago;
  } catch (error) {
    console.error("Refresh check failed:", error.message);
  }

  const refreshed = typeof changedAgo === "number" && changedAgo <= RECENT_SECONDS;
  if (refreshed) {
    revalidatePath("/", "layout");       // every page
    revalidatePath("/sitemap.xml");
  }
  return NextResponse.json({ refreshed }, { headers: { "Cache-Control": "no-store" } });
}
