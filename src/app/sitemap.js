import { API_BASE, REVALIDATE_SECONDS } from "@/lib/config";
export const dynamic = 'force-static';
export const revalidate = 3600; 

// The blog API returns 10 posts per page by default, so read every page.
async function getAllBlogs() {
  const blogs = [];
  let page = 1;
  let hasMore = true;
  while (hasMore) {
    const response = await fetch(
      `${API_BASE}/blog?per_page=100&page=${page}`,
      { next: { revalidate: REVALIDATE_SECONDS } });
    if (!response.ok) break;
    const apiResponse = await response.json();
    if (!Array.isArray(apiResponse.data) || !apiResponse.data.length) break;
    blogs.push(...apiResponse.data);
    hasMore = apiResponse.pagination?.has_more === true;
    page += 1;
  }
  return blogs;
}

export default async function sitemap() {
  const baseUrl = "https://www.theelegance.co.in";
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/hotel-rooms-in-varanasi`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/budget-restaurant-varanasi`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/best-banquet-budget-varanasi`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/best-lounge-varansasi-tafri-elegance`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/facilities`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tariff`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/near-by-place`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
  const roomPages = [
    {
      url: `${baseUrl}/hotel-rooms-in-varanasi/suite-room`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/hotel-rooms-in-varanasi/premium-room`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/hotel-rooms-in-varanasi/standard-room`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  try {
    const nearByPlacesResponse = await fetch(
      API_BASE + "/near-by-pace-list", { next: { revalidate: REVALIDATE_SECONDS } });
    const blogData = await getAllBlogs();

    let nearByPlaces = [];
    if (nearByPlacesResponse.ok) {
      const apiResponse = await nearByPlacesResponse.json();
      const nearByPlacesData = Array.isArray(apiResponse.data)
        ? apiResponse.data
        : [];
      nearByPlaces = nearByPlacesData.map((place) => ({
        url: `${baseUrl}/near-by-place/${place.slug}`,
        lastModified: new Date(Date.now()),
        changeFrequency: "weekly",
        priority: 0.7,
      }));
    }
    const blogPages = blogData.map((blog) => ({
      url: `${baseUrl}/blog/${blog.slug}`,
      lastModified: new Date(Date.now()),
      changeFrequency: "weekly",
      priority: 0.6,
    }));
    return [...staticPages, ...roomPages, ...nearByPlaces, ...blogPages];

  } catch (error) {
    console.error("Sitemap API error:", error.message);
    return [...staticPages, ...roomPages];
  }
}