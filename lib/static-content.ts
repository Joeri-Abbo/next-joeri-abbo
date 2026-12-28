import fs from "fs";
import path from "path";

// Read a JSON file from /public at build time, so the content is in the static HTML.
export function readPublicJson<T>(relativePath: string): T {
    const file = path.join(process.cwd(), "public", relativePath);
    return JSON.parse(fs.readFileSync(file, "utf8")) as T;
}
