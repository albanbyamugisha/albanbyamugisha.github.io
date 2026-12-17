// Kept for the address and share image used across the templates. Edited in Site settings.
import { readFileSync } from "node:fs";
const s = JSON.parse(readFileSync(new URL("./settings.json", import.meta.url), "utf8"));
export default { url: s.site_url.replace(/\/$/, ""), default_og_image: s.share_image };
