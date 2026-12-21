import { toNextJsHandler } from "better-auth/next-js";
import { getAuth } from "@/app/_server/auth";

export const { GET, POST } = toNextJsHandler((request: Request) => getAuth().handler(request));
