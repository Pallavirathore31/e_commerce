import { ensureDbConnected } from "@/lib/db";

let logged = false;

export async function logDbOnce() {
  if (logged) return;
  try {
    await ensureDbConnected();
    console.log("[db] Connected");
  } catch (e) {
    console.error("[db] Connection failed:", e?.message || e);
  } finally {
    logged = true;
  }
}


