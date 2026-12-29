// Room types a guest can choose in the booking form. Also used by the
// /api/enquiry route to check the submitted room.
export const ROOM_TYPES = ["Suite Room", "Premium Room", "Standard Room"];

// Pages label rooms differently ("Premium Rooms", "SUITE ROOM", "Suites").
export function matchRoomType(title) {
  const t = String(title || "").toLowerCase();
  return ROOM_TYPES.find((room) => t.includes(room.split(" ")[0].toLowerCase())) || "";
}
