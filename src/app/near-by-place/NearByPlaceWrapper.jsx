import { API_BASE, REVALIDATE_SECONDS } from "@/lib/config";
import { NeatByPlaceListPage } from './near-by-place-card';
async function getNearByPlaceUrl() {
    try {
        const res = await fetch(API_BASE + "/near-by-pace-list", { next: { revalidate: REVALIDATE_SECONDS } });
        if (!res.ok) {
            throw new Error(`Failed to fetch Near by places: ${res.status}`);
        }
        const data = await res.json();
        if (data && data.status && data.data) {
            return data.data;
        }
        throw new Error("Near by places data not found");
    } catch (error) {
        console.error("API data fetch error:", error);
        return [];
    }
}
export default async function NearByPlaceWrapper() {
    const nearByPlaceData = await getNearByPlaceUrl();
    return (
        <NeatByPlaceListPage initialNearByPlace={nearByPlaceData} />
    );
}

