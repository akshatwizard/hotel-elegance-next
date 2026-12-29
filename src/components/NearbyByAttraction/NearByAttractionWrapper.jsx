import { API_BASE, REVALIDATE_SECONDS } from "@/lib/config";
async function getNearByAttractionUrl() {
    try {
        const res = await fetch(API_BASE + "/attraction-home", { next: { revalidate: REVALIDATE_SECONDS } });
        if (!res.ok) {
            throw new Error(`Failed to fetch attractions. Status: ${res.status}`);
        }
        const data = await res.json();

        if (data && data.data) {
            return data.data;
        }

        throw new Error("Attractions data not found");
    } catch (error) {
        console.error("Api data fetch error:", error);
        return [];
    }
}

import { NearbyByAttraction } from "./NearbyByAttraction";

export default async function NearByAttractionWrapper() {
    const attractionData = await getNearByAttractionUrl();
    return (
        <NearbyByAttraction initialAttractions={attractionData} />
    );
}