import { betterAuth } from "better-auth";
import { createPool } from "mysql2/promise";
import {drizzle} from "drizzle-orm/mysql2";
import {drizzleAdapter} from "@better-auth/drizzle-adapter";
import {db} from "./db/index.ts";

export const auth = betterAuth({
    baseURL:process.env.BETTER_AUTH_URL,
    database: drizzleAdapter(db,{
        provider:"mysql"
    }),
    emailAndPassword:{
        enabled:true
    },
})
