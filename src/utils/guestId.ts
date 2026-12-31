export const GUEST_ID_STORAGE_KEY = "guestId";

const persistGuestCookie = (guestId: string) => {
  document.cookie = `${GUEST_ID_STORAGE_KEY}=${guestId}; path=/; SameSite=Lax`;
};

export const getOrCreateGuestId = (): string | null => {
  if (typeof window === "undefined") {
    return null;
  }

  const existingGuestId = window.sessionStorage.getItem(GUEST_ID_STORAGE_KEY);
  if (existingGuestId) {
    persistGuestCookie(existingGuestId);
    return existingGuestId;
  }

  const guestId =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `guest-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

  window.sessionStorage.setItem(GUEST_ID_STORAGE_KEY, guestId);
  persistGuestCookie(guestId);
  return guestId;
};

export const clearGuestId = () => {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.removeItem(GUEST_ID_STORAGE_KEY);
  document.cookie = `${GUEST_ID_STORAGE_KEY}=; path=/; max-age=0; SameSite=Lax`;
};
