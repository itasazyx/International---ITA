import crypto from "crypto";
import { readJsonArray, writeJsonArray } from "./store";

export interface StoredInquiry {
  id: string;
  code: string;
  track: "custom" | "ready-made";
  selectedItem: string;
  budget: string;
  name: string;
  email: string;
  brief: string;
  status: "New" | "Replied" | "In Progress";
  createdAt: string;
}

const INQUIRIES_KEY = "ita:inquiries";
const INQUIRIES_FILE = "inquiries.json";

export async function readInquiries(): Promise<StoredInquiry[]> {
  return readJsonArray<StoredInquiry>(INQUIRIES_KEY, INQUIRIES_FILE);
}

export async function appendInquiry(input: {
  track: "custom" | "ready-made";
  selectedItem: string;
  budget: string;
  name: string;
  email: string;
  brief: string;
}): Promise<StoredInquiry> {
  const existing = await readInquiries();
  const shortNum = String(existing.length + 1001);
  const record: StoredInquiry = {
    id: crypto.randomUUID(),
    code: `ITA-${shortNum}`,
    track: input.track,
    selectedItem: input.selectedItem,
    budget: input.budget,
    name: input.name,
    email: input.email.toLowerCase(),
    brief: input.brief,
    status: "New",
    createdAt: new Date().toISOString(),
  };

  // Store newest first (cap cleanly at 500 entries)
  const next = [record, ...existing].slice(0, 500);
  await writeJsonArray(INQUIRIES_KEY, INQUIRIES_FILE, next);
  return record;
}
