import { config } from "dotenv";
import { resolve } from "node:path";
export const NODE_ENV = process.env.NODE_ENV;
const envPath = {
  development: ".env.development",
  production: ".env.production",
};
config({
  path: resolve(`./config/${envPath[NODE_ENV] || envPath.development}`),
});
export const PORT = process.env.PORT ?? 7000;
export const DATABASE_URI = process.env.DATABASE_URI;
export const SALT = process.env.SALT;
export const ENCRYPTION_SECRET_KEY = process.env.ENCRYPTION_SECRET_KEY;
export const JWT_SECRET_KEY = process.env.JWT_SECRET;
export const EXPIRES_IN = process.env.JWT_EXPIRES_IN;
