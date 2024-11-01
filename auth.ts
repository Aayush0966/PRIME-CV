import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import { getUserFromDb } from "./lib/dbConnect";
import { comparePasswords } from "@/utils/password";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      async authorize(credentials) {
        try {
          const { email, password } = credentials as {
            email: string;
            password: string;
          };

          const user = await getUserFromDb(email);

          if (!user) {
            return null;
          }

          const isValidPassword = await comparePasswords(
            password,
            user.password
          );

          if (!isValidPassword) {
            return null;
          }
          return { ...user, fullName: user.fullName };
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      }
    }),
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
    }),
  ],
  pages: {
    signIn: '/auth/signin',
    error: '/auth/error',
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.fullName = user.fullName; 
        token.image = user.image;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.name = token.name as string;
        session.user.fullName = token.fullName as string;
        session.user.image = token.image as string;
        session.user.email = token.email as string;
      }
      return session;
    },
  },
});
