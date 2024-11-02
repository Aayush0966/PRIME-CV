// types/next-auth.d.ts
import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      _id: string;
      id: string;
      name: string;
      image: string;
      email: string;
      provider?: string;
    };
    message?: string;
  }

  interface User {
    id: string;
    name: string;
    image: string;
    _id: string;
    email: string;
    provider?: string;
  }
}
