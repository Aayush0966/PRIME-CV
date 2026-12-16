import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import { createUserInDb, getUserFromDb, getUserFromDbWithPassword, updateUserInDb } from "./lib/dbConnect";
import { comparePasswords } from "@/lib/utils/password";

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  providers: [
    Credentials({
      async authorize(credentials: any) {
        try {
          const { email, password } = credentials;

          const user = await getUserFromDbWithPassword(email);


          if (!user) {
            return null;
          }

          const isValidPassword = await comparePasswords(
            password,
            user.password as string
          );


          if (!isValidPassword) {
            return null;
          }


          return {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
            image: user.image ?? undefined,
            _id: user._id.toString()
          };
        } catch (error) {
          console.error("Detailed auth error:", error);
          return null;
        }
      }
    }),
    GithubProvider({
      clientId: process.env.AUTH_GITHUB_ID,
      clientSecret: process.env.AUTH_GITHUB_SECRET,
    }),
    GoogleProvider({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
  pages: {
    signIn: '/signin',
    error: '/auth/error',
    signOut: '/signout',
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },
  callbacks: {
    async signIn({ user, account, profile }: any) {
      if (!user) return false;

      const existingUser = await getUserFromDb(user?.email ?? '');
      user._id = existingUser?._id ?? user._id;

      if (!existingUser) {
        try {
          const newUser = await createUserInDb({
            name: user.name ?? '',
            email: user.email ?? '',
            image: user.image ?? undefined,
            provider: account?.provider || 'credentials'
          });
          user._id = newUser._id;
          return true;
        } catch (error) {
          console.error('Error creating new user:', error);
          return false;
        }
      } else {
        if (!existingUser.provider) {
          try {
            await updateUserInDb(existingUser._id.toString(), {
              provider: account?.provider || 'credentials'
            });
          } catch (error) {
            console.error('Error updating user provider:', error);
          }
        }
        return true;
      }
    },
    async jwt({ token, user, account }: any) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.image = user.image;
        token._id = user._id?.toString();
      }
      return token;
    },
    async session({ session, token }: any) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.name = token.name as string;
        session.user.email = token.email as string;
        session.user.image = token.image as string;
        session.user._id = token._id as string;


      }
      return session;
    },
  },
});

