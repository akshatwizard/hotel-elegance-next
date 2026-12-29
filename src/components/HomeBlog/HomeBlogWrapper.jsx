import { API_BASE, REVALIDATE_SECONDS } from "@/lib/config";
import { HomeBlog } from './HomeBlog';
async function getHomeBlogData() {
    try {
        const res = await fetch(API_BASE + "/home-blog", { next: { revalidate: REVALIDATE_SECONDS } });


        if (!res.ok) {
            throw new Error(`Failed to fetch blog data. Status: ${res.status}`);
        }
        const data = await res.json();
        if (data && data.data) {
            return data.data;
        }
        throw new Error("Blog data not found");
    } catch (error) {
        console.error("Blog data fetch error:", error);
        return [];
    }
}

export default async function HomeBlogWrapper() {
    const blogData = await getHomeBlogData();
    return (
        <HomeBlog initialBlogData={blogData} />
    );
}