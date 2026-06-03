import mongoose from "mongoose";

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/apcbet";

  mongoose.set("strictQuery", true);

  try {
    await mongoose.connect(uri);
    await ensureOptionalUserEmailIndex();
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed", error);
    process.exit(1);
  }
}

async function ensureOptionalUserEmailIndex() {
  const collection = mongoose.connection.db.collection("users");
  const exists = await collectionExists("users");

  if (!exists) return;

  await collection.updateMany(
    { $or: [{ email: null }, { email: "" }] },
    { $unset: { email: "" } }
  );

  const indexes = await collection.indexes();
  const emailIndex = indexes.find((index) => index.name === "email_1");
  const hasOptionalEmailIndex =
    emailIndex?.unique === true &&
    emailIndex?.partialFilterExpression?.email?.$type === "string";

  if (emailIndex && !hasOptionalEmailIndex) {
    await collection.dropIndex("email_1");
  }

  if (!hasOptionalEmailIndex) {
    await collection.createIndex(
      { email: 1 },
      {
        name: "email_1",
        unique: true,
        partialFilterExpression: { email: { $type: "string" } },
      }
    );
  }
}

async function collectionExists(name) {
  const matches = await mongoose.connection.db
    .listCollections({ name }, { nameOnly: true })
    .toArray();
  return matches.length > 0;
}
