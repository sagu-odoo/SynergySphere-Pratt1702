// src/config/env.ts
import dotenv from "dotenv";
dotenv.config();

export const env = {
  port: Number(process.env.PORT || 5000),
  dbUrl: process.env.DATABASE_URL || "",
  tables: {
    users: process.env.USERS_TABLE || "users",
    projects: process.env.PROJECTS_TABLE || "projects",
    tasks: process.env.TASKS_TABLE || "tasks",
  },
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET || "dev_access_secret",
    refreshSecret: process.env.JWT_REFRESH_SECRET || "dev_refresh_secret",
    accessExpires: process.env.JWT_ACCESS_EXPIRES || "15m",
    refreshExpires: process.env.JWT_REFRESH_EXPIRES || "7d",
  },
  nodeEnv: process.env.NODE_ENV || "development",
};
