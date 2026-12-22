import type { Metadata } from "next";
import { AuthRoute } from "@/app/_components/auth/auth-route";

export const metadata: Metadata = { title: "Create an account" };

export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  return <AuthRoute mode="signUp" searchParams={await searchParams} />;
}
