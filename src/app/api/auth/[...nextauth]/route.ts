/* eslint-disable @typescript-eslint/no-unused-vars */
import { authOptions } from "@/app/lib/auth";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
 // Move config to a separate file

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
