import { promises as fs } from "node:fs";
import path from "node:path";
import type { PriceGroup } from "../model/types";

export async function getPriceGroups(): Promise<PriceGroup[]> {
  try {
    const source = await fs.readFile(path.join(process.cwd(), "public", "price.json"), "utf8");
    const groups = JSON.parse(source) as PriceGroup[];
    return Array.isArray(groups) ? groups : [];
  } catch {
    return [];
  }
}
