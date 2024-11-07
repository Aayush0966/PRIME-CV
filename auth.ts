import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import { createUserInDb, getUserFromDb, getUserFromDbWithPassword, getUserWithCVData, updateUserInDb } from "./lib/dbConnect";
import { comparePasswords } from "@/lib/utils/password";
import IUser from "./models/userModel";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      async authorize(credentials) {
        try {
          const { email, password } = credentials as {
            email: string;
            password: string;
          };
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
            _id: user._id.toString()
          };
        } catch (error) {
          console.error("Detailed auth error:", error);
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
    signIn: '/signin',
    error: '/auth/error',
    signOut: '/signout',
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      if (!user) return false;
      
      const existingUser = await getUserFromDb(user?.email ?? '');
      user._id = existingUser?._id ?? user._id;

      if (!existingUser) {
        try {
          const newUser = await createUserInDb({
            ...user,
            provider: account?.provider || 'credentials'
          } as unknown as typeof IUser);
          user._id = newUser._id;
          return true;
        } catch (error) {
          console.error('Error creating new user:', error);
          return false;
        }
      } else {
        if (!existingUser.provider) {
          try {
            await updateUserInDb(existingUser._id, {
              provider: account?.provider || 'credentials'
            } as Partial<typeof IUser>);
          } catch (error) {
            console.error('Error updating user provider:', error);
          }
        }
        return true;
      }
    },
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id; 
        token.name = user.name;
        token.email = user.email;
        token.image = user.image; 
        token._id = user._id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.name = token.name as string;
        session.user.email = token.email as string;
        session.user.image = token.image as string;
        session.user._id = token._id as string;

        const cvData = await getUserWithCVData(session.user._id);
        if (cvData) {
          session.user.cvData = cvData.data;
        }
      }
      return session;
    },
  },
});

