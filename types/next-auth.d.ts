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
      cvData?: any;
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

declare global {
  var mongoose: {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  };
}

declare module "next/config" {
  interface DevIndicators {
    appIsrStatus?: boolean, // defaults to true
    buildActivity?: boolean, // defaults to true
    buildActivityPosition?: 'bottom-right'
    | 'bottom-left'
    | 'top-right'
    | 'top-left', // defaults to 'bottom-right'
  }
}