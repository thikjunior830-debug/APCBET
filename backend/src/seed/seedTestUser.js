import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectDatabase } from "../config/database.js";
import User from "../models/User.js";

await connectDatabase();

const testUsername = process.env.TEST_USER_USERNAME || "testuser";
const testPhone = process.env.TEST_USER_PHONE || "1234567890";
const testEmail = process.env.TEST_USER_EMAIL || "testuser@example.local";
const testPassword = process.env.TEST_USER_PASSWORD || "Test@12345";

const existingUser = await User.findOne({ username: testUsername });

if (existingUser) {
  console.log(`Test user already exists: ${testUsername}`);
  process.exit(0);
}

const passwordHash = await bcrypt.hash(testPassword, 12);
await User.create({
  username: testUsername,
  phone: testPhone,
  email: testEmail,
  passwordHash,
  status: "active",
  role: "player",
  wallet: {
    balance: 100,
    lockedBalance: 0,
    currency: "USD",
  },
});

console.log(`Seeded test user: ${testUsername}`);
console.log(`Test user credentials:
  Username: ${testUsername}
  Password: ${testPassword}
  Email: ${testEmail}
  Phone: ${testPhone}
  Initial Wallet: $100 USD`);
console.log("Test user can now login via POST /api/auth/login");
process.exit(0);
