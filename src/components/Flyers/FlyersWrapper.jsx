import { API_BASE, REVALIDATE_SECONDS } from "@/lib/config";
import { Flyers } from "./Flyers";
async function getFlyersUrl() {
    try {
        const res = await fetch(API_BASE + "/flyers-home", { next: { revalidate: REVALIDATE_SECONDS } });

        if (!res.ok) {
            throw new Error(`Failed to fetch flyers. Status: ${res.status}`);
        }

        const data = await res.json();

        if (data && data.status && data.data) {
            return data.data;
        }

        throw new Error("Flyers data not found");
    } catch (error) {
        console.error("Flyers API fetch error:", error);
        return [];
    }
}

export default async function FlyersWrapper() {
    const flyersData = await getFlyersUrl();
    return (
        <Flyers initialFlyers={flyersData} />
    );
}
