import dotenv from "dotenv";
import { drizzle } from "drizzle-orm/mysql2";
// import mysql from "mysql2/promise";

dotenv.config();

export const db = drizzle(process.env.DATABASE_URL!);
