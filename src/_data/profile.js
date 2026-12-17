// Short names used by the templates, taken from Site settings.
import { readFileSync } from "node:fs";
export default JSON.parse(readFileSync(new URL("./settings.json", import.meta.url), "utf8"));
