import { API_BASE, REVALIDATE_SECONDS } from "@/lib/config";
import { getAllBlogs } from "@/lib/blogs";
import { blogLastModified, toDate } from "@/lib/dates";

// lastModified is given only where the content backend knows the real date.
// Google ignores the whole field on a site where the dates are not accurate,
// so pages without a known date leave it out.
export const dynamic = 'force-static';
export const revalidate = 3600; 

export default async function sitemap() {
  const baseUrl = "https://www.theelegance.co.in";
  const staticPages = [
    {
      url: baseUrl,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/hotel-rooms-in-varanasi`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/budget-restaurant-varanasi`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/best-banquet-budget-varanasi`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/best-lounge-varansasi-tafri-elegance`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/facilities`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/gallery`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tariff`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/near-by-place`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
  const roomPages = [
    {
      url: `${baseUrl}/hotel-rooms-in-varanasi/suite-room`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/hotel-rooms-in-varanasi/premium-room`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/hotel-rooms-in-varanasi/standard-room`,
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
        lastModified: toDate(place.updated_at),
        changeFrequency: "weekly",
        priority: 0.7,
      }));
    }
    const blogPages = blogData.map((blog) => ({
      url: `${baseUrl}/blog/${blog.slug}`,
      lastModified: blogLastModified(blog),
      changeFrequency: "weekly",
      priority: 0.6,
    }));
    // The Blog page changes when a post is added or edited.
    const newestPost = blogPages
      .map((page) => page.lastModified)
      .filter(Boolean)
      .sort((a, b) => b - a)[0];
    const blogIndex = staticPages.find((page) => page.url === `${baseUrl}/blog`);
    if (newestPost) blogIndex.lastModified = newestPost;
    return [...staticPages, ...roomPages, ...nearByPlaces, ...blogPages];

  } catch (error) {
    console.error("Sitemap API error:", error.message);
    return [...staticPages, ...roomPages];
  }
}