import { API_BASE, REVALIDATE_SECONDS } from "@/lib/config";

// The blog API returns 10 posts per page by default, so read every page.
export async function getAllBlogs() {
  const blogs = [];
  let page = 1;
  let hasMore = true;
  while (hasMore) {
    const response = await fetch(
      `${API_BASE}/blog?per_page=100&page=${page}`,
      { next: { revalidate: REVALIDATE_SECONDS } });
    if (!response.ok) {
      console.error(`Blog list API failed: ${response.status}`);
      break;
    }
    const apiResponse = await response.json();
    if (!Array.isArray(apiResponse.data) || !apiResponse.data.length) break;
    blogs.push(...apiResponse.data);
    hasMore = apiResponse.pagination?.has_more === true;
    page += 1;
  }
  return blogs;
}
