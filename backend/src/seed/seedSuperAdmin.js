import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectDatabase } from "../config/database.js";
import Admin from "../models/Admin.js";

await connectDatabase();

const username = process.env.SEED_ADMIN_USERNAME || "admin";
const email = process.env.SEED_ADMIN_EMAIL || "admin@apcbet.local";
const password = process.env.SEED_ADMIN_PASSWORD || "Admin@12345";
const passwordHash = await bcrypt.hash(password, 12);

const update = {
  email,
  passwordHash,
  role: "super_admin",
  permissions: ["*"],
  status: "active",
};

const existingAdmin = await Admin.findOne({ username });

if (existingAdmin) {
  await Admin.updateOne({ _id: existingAdmin._id }, update);
  console.log(`Updated existing admin user: ${username}`);
  process.exit(0);
}

await Admin.create({
  username,
  ...update,
});

console.log(`Seeded admin user: ${username}`);
console.log("Use the default admin credentials only in development/testing environments.");
process.exit(0);
