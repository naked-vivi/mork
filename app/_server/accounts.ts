import "server-only";
import { headers } from "next/headers";
import { getAuth } from "@/app/_server/auth";

export const listSignInAccounts = async (): Promise<readonly SignInAccount[]> => {
  const accounts = await getAuth().api.listUserAccounts({ headers: await headers() });
  return accounts.map((account) => ({ id: account.id, providerId: account.providerId }));
};
