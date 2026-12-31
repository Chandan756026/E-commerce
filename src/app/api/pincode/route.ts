import { NextRequest, NextResponse } from "next/server";
import https from "node:https";

function fetchPincode(pincode: string): Promise<string> {
  return new Promise((resolve, reject) => {
    https
      .get(
        `https://api.postalpincode.in/pincode/${pincode}`,
        { rejectUnauthorized: false },
        (res) => {
          let body = "";
          res.on("data", (chunk) => (body += chunk));
          res.on("end", () => resolve(body));
        }
      )
      .on("error", reject);
  });
}

export async function GET(request: NextRequest) {
  const pincode = request.nextUrl.searchParams.get("pincode");

  if (!pincode || !/^\d{6}$/.test(pincode)) {
    return NextResponse.json({ error: "Invalid pincode" }, { status: 400 });
  }

  try {
    const raw = await fetchPincode(pincode);
    const data = JSON.parse(raw);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Upstream error" }, { status: 502 });
  }
}
