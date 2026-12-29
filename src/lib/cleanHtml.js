// Text pasted into the admin can carry ChatGPT's tracking tag in its links
// (?utm_source=chatgpt.com). Remove the tag and keep the rest of the address.
export function cleanHtml(html) {
  return String(html || "")
    .replace(/([?&](?:amp;)?)utm_source=chatgpt\.com(&(?:amp;)?)?/g, (match, before, after) =>
      after ? before : ""
    );
}
