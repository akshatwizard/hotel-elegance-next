import { API_BASE, REVALIDATE_SECONDS } from "@/lib/config";
async function getNearByPlaceUrl() {
    try {
        const res = await fetch(API_BASE + "/near-place-home", { next: { revalidate: REVALIDATE_SECONDS } });
        if (!res.ok) {
            throw new Error(`Failed to fetch Near by place Status: ${res.status}`);
        }
        const data = await res.json(); 
        if (data && data.data) {
            return data.data;
        }
        console.log(data);
        throw new Error("Near by place not found");
    } catch (error) {
        console.error("Api data fetch error:", error);
        return [];
    }
}

import { NearByPlace } from "./NearByPlace";

export default async function NearByPlaceWrapper() {
    const nearByPlaceData = await getNearByPlaceUrl();

    return (
        <NearByPlace initialNearByPlace={nearByPlaceData} />
    );
}