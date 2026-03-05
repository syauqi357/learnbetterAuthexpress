import { betterAuth } from "better-auth";
import { createPool } from "mysql2/promise";
import {drizzle} from "drizzle-orm/mysql2";
import {drizzleAdapter} from "@better-auth/drizzle-adapter";
import {db} from "./db/index.ts";
import {user,session,account,verification} from "./db/schema/auth-schema.ts";

export const auth = betterAuth({
    baseURL:process.env.BETTER_AUTH_URL,
    trustedOrigins: [process.env.FRONTEND_URL!],
    database: drizzleAdapter(db,{
        provider:"mysql",
        schema:{
            user,
            session,
            account,
            verification
        }
    }),
    emailAndPassword:{
        enabled:true
    },
})
