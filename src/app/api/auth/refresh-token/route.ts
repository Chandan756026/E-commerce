/* eslint-disable @typescript-eslint/no-explicit-any */
// app/api/auth/refresh-token/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import axios from "axios";
import { BASE_URL } from "@/utils/api";

export async function POST() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refreshToken")?.value;

  console.log("Attempting token refresh with refresh token:", refreshToken);

  if (!refreshToken || refreshToken === "undefined") {
    return NextResponse.json({ error: "No refresh token" }, { status: 401 });
  }

  try {
    const { data } = await axios.post(`${BASE_URL}auth/token/refresh/`, {
      refresh: refreshToken,
    });

    const accessTokenExpiry = new Date(Date.now() + 20 * 60 * 1000); // 20 min
    const refreshTokenExpiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    cookieStore.set("accessToken", data.access, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      expires: accessTokenExpiry,
    });

    // Only rotate the refresh token cookie if Django returned a new one
    if (data.refresh) {
      cookieStore.set("refreshToken", data.refresh, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        expires: refreshTokenExpiry,
      });
    }

    return NextResponse.json({ success: true, accessToken: data.access });
  } catch (error: any) {
    console.error(
      "Token refresh failed:",
      error,
      error.response?.data || error.message,
    );
    // Clear potentially corrupted tokens so the client is forced to re-login
    cookieStore.delete("accessToken");
    cookieStore.delete("refreshToken");
    return NextResponse.json({ error: "Refresh failed" }, { status: 401 });
  }
}
