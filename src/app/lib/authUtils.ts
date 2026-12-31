/* eslint-disable @typescript-eslint/no-explicit-any */
import { signOut } from "next-auth/react";

export const fetchAccessToken = async () => {
  try {
    const response = await fetch("/api/auth/refresh-token", {
      method: "POST",
    });

    if (!response.ok) {
      throw new Error("Failed to refresh token");
    }

    const data = await response.json();
    if (!data.success) {
      throw new Error("Token refresh API responded with error");
    }
  } catch (err) {
    console.error("Token refresh failed", err);
  }
};

export const checkSessionRefreshToken = (session: any) => {
  if (
    session?.user &&
    (!session.user.refreshToken || session.user.refreshToken === "undefined")
  ) {
    console.warn("Missing tokens, logging out...");
    signOut({ callbackUrl: "/login" });
  }
};

export const checkSessionAccessToken = (session: any) => {
  if (session?.user && !session.user.accessToken) {
    fetchAccessToken();
  }
};
