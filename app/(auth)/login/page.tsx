import type { Metadata } from "next";
import { AuthRoute } from "@/app/_components/auth/auth-route";

export const metadata: Metadata = { title: "Welcome back" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  return <AuthRoute mode="signIn" searchParams={await searchParams} />;
}
