import { BASE_URL } from "@/utils/api";
import { logCartMerge } from "@/utils/cartMerge";
import { GUEST_ID_STORAGE_KEY } from "@/utils/guestId";
import axios from "axios";
import { NextAuthOptions, Session } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { cookies } from "next/headers";

type CookieStore = Awaited<ReturnType<typeof cookies>>;

const resolveGuestId = (
  credentialGuestId?: string | null,
  cookieGuestId?: string | null,
) => {
  const fromCredential = credentialGuestId?.trim();
  if (fromCredential) return fromCredential;
  return cookieGuestId?.trim() || null;
};

const guestAuthConfig = (
  guestId: string | null,
  body: Record<string, unknown>,
) => ({
  data: guestId ? { ...body, guest_id: guestId } : body,
  headers: {
    "Content-Type": "application/json",
    ...(guestId ? { "X-Guest-ID": guestId } : {}),
  },
});

const clearGuestCookie = (cookieStore: CookieStore) => {
  cookieStore.set(GUEST_ID_STORAGE_KEY, "", {
    path: "/",
    maxAge: 0,
    sameSite: "lax",
  });
};

interface CustomerSession extends Session {
  user: {
    id?: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
    accessToken?: string;
    refreshToken?: string;
  };
}

export const authOptions: NextAuthOptions = {
  providers: [
    //Email Password Provider
    CredentialsProvider({
      name: "Email",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        guestId: { label: "Guest ID", type: "text" },
      },

      async authorize(credentials) {
        // Replace with actual authentication logic
        try {
          const guestId = resolveGuestId(
            credentials?.guestId,
            (await cookies()).get(GUEST_ID_STORAGE_KEY)?.value,
          );
          const request = guestAuthConfig(guestId, {
            email: credentials?.email,
            password: credentials?.password,
          });

          const { data } = await axios.post(
            `${BASE_URL}auth/login/`,
            request.data,
            { headers: request.headers },
          );
          logCartMerge("auth/login/", data);

          const accessTokenExpiry = new Date(Date.now() + 20 * 60 * 1000); // 20 minutes
          const refreshTokenExpiry = new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000,
          ); // 7 days

          const cookieStore = await cookies();
          cookieStore.set("accessToken", data.access, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            expires: accessTokenExpiry,
          });
          cookieStore.set("refreshToken", data.refresh, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            expires: refreshTokenExpiry,
          });
          clearGuestCookie(cookieStore);
          return {
            id: "4",
            email: credentials?.email,
            accessToken: data.access,
            refreshToken: data.refresh,
          };
        } catch (error) {
          if (axios.isAxiosError(error) && error.response) {
            throw new Error(
              error.response.data.detail || "Authentication failed",
            );
          }
        }
        // if (credentials?.email === "test@example.com" && credentials.password === "password") {
        //   return { id: "1", name: "Test User", email: credentials.email };
        // }

        throw new Error("Invalid email or password");
      },
    }),

    //Token Provider for session establishment after OTP verification
    CredentialsProvider({
      id: "token",
      name: "Token",
      credentials: {
        accessToken: { label: "Access Token", type: "text" },
        refreshToken: { label: "Refresh Token", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.accessToken || !credentials?.refreshToken)
          return null;
        const cookieStore = await cookies();
        const accessTokenExpiry = new Date(Date.now() + 20 * 60 * 1000);
        const refreshTokenExpiry = new Date(
          Date.now() + 7 * 24 * 60 * 60 * 1000,
        );
        cookieStore.set("accessToken", credentials.accessToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          path: "/",
          expires: accessTokenExpiry,
        });
        cookieStore.set("refreshToken", credentials.refreshToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          path: "/",
          expires: refreshTokenExpiry,
        });
        return { id: "user", accessToken: credentials.accessToken };
      },
    }),

    //Phone OTP Provider
    CredentialsProvider({
      id: "phone",
      name: "Phone",
      credentials: {
        phone: { label: "Phone", type: "text" },
        otp: { label: "OTP", type: "text" },
        guestId: { label: "Guest ID", type: "text" },
      },
      async authorize(credentials) {
        try {
          const guestId = resolveGuestId(
            credentials?.guestId,
            (await cookies()).get(GUEST_ID_STORAGE_KEY)?.value,
          );
          const request = guestAuthConfig(guestId, {
            phone_number: credentials?.phone,
            otp: credentials?.otp,
          });
          const { data } = await axios.post(
            `${BASE_URL}auth/login/phone/`,
            request.data,
            { headers: request.headers },
          );
          logCartMerge("auth/login/phone/", data);
          // Set cookies and return user object as in email login
          const accessTokenExpiry = new Date(Date.now() + 20 * 60 * 1000);
          const refreshTokenExpiry = new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000,
          );
          const cookieStore = await cookies();
          cookieStore.set("accessToken", data.access, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            expires: accessTokenExpiry,
          });
          cookieStore.set("refreshToken", data.refresh, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            expires: refreshTokenExpiry,
          });
          clearGuestCookie(cookieStore);
          return {
            id: data.user?.id || "phone",
            phone: credentials?.phone,
            accessToken: data.access,
            refreshToken: data.refresh,
          };
        } catch (error) {
          if (axios.isAxiosError(error) && error.response) {
            throw new Error(
              error.response.data.detail || "Authentication failed",
            );
          }
        }
        throw new Error("Invalid phone or password");
      },
    }),
    //Google Provider
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  pages: {
    signIn: "/login", // Custom login page
  },
  callbacks: {
    async jwt({ token, account }) {
      // Store Google access token when signing in
      // console.log(session,"SESSION","USER",user);

      if (account?.provider === "google") {
        // if (account.provider === "credentials") {
        //   // token.accessToken = user?.accessToken;
        //   token.refreshToken = "";

        // }else if (account.provider === "google") {

        token.accessToken = account.access_token;
        // console.log(account.id_token);
        try {
          const guestId = resolveGuestId(
            null,
            (await cookies()).get(GUEST_ID_STORAGE_KEY)?.value,
          );
          const request = guestAuthConfig(guestId, {
            id_token: account.id_token,
          });
          const { data } = await axios.post(
            `${BASE_URL}auth/google/login/`,
            request.data,
            { headers: request.headers },
          );
          logCartMerge("auth/google/login/", data);

          const accessTokenExpiry = new Date(Date.now() + 20 * 60 * 1000); // 20 minutes
          // Refresh token expires in 7 days
          const refreshTokenExpiry = new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000,
          );

          const cookieStore = await cookies();
          cookieStore.set("accessToken", data.access, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            expires: accessTokenExpiry,
          });
          cookieStore.set("refreshToken", data.refresh, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            expires: refreshTokenExpiry,
          });
          clearGuestCookie(cookieStore);
          token.backendAccessToken = data.access;
          token.backendRefreshToken = data.refresh;
        } catch (error) {
          console.error("Google login error:", error);
        }
        // }
      }
      // Persist any backend tokens stored on the JWT into the session/cookies
      return token;
    },
    async session({
      session,
      token,
    }: {
      session: Session;
      token: { sub?: string };
    }) {
      const cookieStore = await cookies();
      let accessToken = cookieStore.get("accessToken")?.value;
      const refreshToken = cookieStore.get("refreshToken")?.value;

      // Access cookie expired but refresh still alive -> mint a new access token
      // server-side so the session always carries a valid token.
      if (
        (!accessToken || accessToken === "undefined") &&
        refreshToken &&
        refreshToken !== "undefined"
      ) {
        try {
          const { data } = await axios.post(
            `${BASE_URL}auth/token/refresh/`,
            { refresh: refreshToken },
            { headers: { "Content-Type": "application/json" } },
          );

          accessToken = data.access;
          const accessTokenExpiry = new Date(Date.now() + 20 * 60 * 1000);
          cookieStore.set("accessToken", data.access, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            expires: accessTokenExpiry,
          });

          if (data.refresh) {
            const refreshTokenExpiry = new Date(
              Date.now() + 7 * 24 * 60 * 60 * 1000,
            );
            cookieStore.set("refreshToken", data.refresh, {
              httpOnly: true,
              secure: process.env.NODE_ENV === "production",
              sameSite: "strict",
              path: "/",
              expires: refreshTokenExpiry,
            });
          }
        } catch (error) {
          console.error("Session token refresh failed:", error);
        }
      }

      session.user = {
        ...session.user,
        id: token.sub,
        accessToken,
        refreshToken,
      } as CustomerSession["user"];

      return session as CustomerSession;
    },
    async redirect({ baseUrl }) {
      return `${baseUrl}/`; // Ensure a fully qualified URL
    },
  },
  secret: process.env.NEXTAUTH_SECRET!,
  session: { strategy: "jwt" },
};

// export const fetchAccessToken = async () => {
//   const cookieStore = await cookies();
//   const refreshToken = cookieStore.get("refreshToken");
//   const {data} = await axios.post(`${BASE_URL}auth/token/refresh/`, { "refresh": refreshToken?.value }, {
//     headers: {
//       'Content-Type': 'application/json',
//     },
//   });
//   const accessTokenExpiry = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
//   const refreshTokenExpiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
//   cookieStore.set("accessToken", data.access, {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === "production",
//     path: "/",
//     expires: accessTokenExpiry,
//   });
//   cookieStore.set("refreshToken", data.refresh, {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === "production",
//     path: "/",
//     expires: refreshTokenExpiry,
//   });
// };
