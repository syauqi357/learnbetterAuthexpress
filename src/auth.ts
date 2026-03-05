import { betterAuth } from "better-auth";
import { createPool } from "mysql2/promise";
import {drizzle} from "drizzle-orm/mysql2";
import {drizzleAdapter} from "@better-auth/drizzle-adapter";
import {db} from "./db/index.js";

export const auth = betterAuth({
    database: drizzleAdapter(db,{
        provider:"mysql"
    }),
    emailAndPassword:{
        enabled:true
    },
})
