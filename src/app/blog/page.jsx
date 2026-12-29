import { buildMetadata } from "@/utils/metadata";
import { getAllBlogs } from "@/lib/blogs";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import BlogList from "./BlogList";

async function getBlogList() {
    try {
        return await getAllBlogs();
    } catch (error) {
        console.error("Blog fetch error:", error);
        return [];
    }
}
export const metadata = buildMetadata({
    title: "Varanasi Travel & Hotel Blog",
    description:
        "Explore our Varanasi travel blog covering hotel stays, nearby attractions, food experiences, travel tips, and insights for a memorable visit.",
    path: "/blog",
});

export default async function BlogPage() {
    const blogData = await getBlogList();

    return (
        <>
            <Breadcrumb
                title="Blog" heading="Varanasi Travel & Hotel Blog"
                backgroundImage="/assets/dev-img/bread-banner/Tariff.webp"
                mobileBackgroundImage=""
                subtitle=""
            />

            <section className="section-spa padding-b-50 list-blog-section">
                <div className="container">
                    <BlogList initialBlogData={blogData} />
                </div>
            </section>
        </>
    );
}
