// Technologies as a lookup by id. The list itself is edited in the CMS (Technologies).
import { readFileSync } from "node:fs";
const list = JSON.parse(readFileSync(new URL("./technologies.json", import.meta.url), "utf8")).technologies;
export default Object.fromEntries(list.map((t) => [t.id, t]));
