export const RESERVE_EVENT = "kusoto-reserve";

export function emitReserve() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(RESERVE_EVENT));
  }
}

export function subscribeReserve(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(RESERVE_EVENT, callback);
  return () => window.removeEventListener(RESERVE_EVENT, callback);
}
