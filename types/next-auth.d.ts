// types/next-auth.d.ts
import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name: string;
      fullName: string;
      image: string;
      email: string;
    };
    message?: string;
  }

  interface User {
    id: string;
    name: string;
    fullName: string;
    image: string;
    email: string;
  }
}
