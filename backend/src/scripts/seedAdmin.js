import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectDatabase } from "../config/database.js";
import Admin from "../models/Admin.js";

await connectDatabase();

const username = process.env.SEED_ADMIN_USERNAME || "admin";
const email = process.env.SEED_ADMIN_EMAIL || "admin@apcbet.local";
const password = process.env.SEED_ADMIN_PASSWORD || "ChangeMe123!";

const existing = await Admin.findOne({ username });

if (existing) {
  console.log(`Admin already exists: ${username}`);
  process.exit(0);
}

await Admin.create({
  username,
  email,
  passwordHash: await bcrypt.hash(password, 12),
  role: "super_admin",
  permissions: ["*"],
  status: "active",
});

console.log(`Seeded admin user: ${username}`);
console.log("Set SEED_ADMIN_PASSWORD before production use.");
process.exit(0);
