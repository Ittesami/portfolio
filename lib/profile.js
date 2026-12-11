import { cache } from "react";
import { getDb } from "./mongodb";
import { profile as fallback } from "./profile-data";

// Site content: the database copy when available, otherwise the built-in defaults.
export const getProfile = cache(async () => {
  try {
    const db = await getDb();
    if (db) {
      const doc = await db.collection("profile").findOne({ _id: "main" });
      if (doc) {
        const { _id, ...fields } = doc;
        const merged = { ...fallback, ...fields };
        // Screenshots are files in the repo, so they come from the built-in data.
        const builtIn = Object.fromEntries(fallback.projects.map((x) => [x.slug, x.shots]));
        merged.projects = merged.projects.map((x) => ({ ...x, shots: x.shots ?? builtIn[x.slug] }));
        return merged;
      }
    }
  } catch (err) {
    console.error("[profile] falling back to built-in content:", err.message);
  }
  return fallback;
});
