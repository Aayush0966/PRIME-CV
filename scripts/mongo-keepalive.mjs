// MongoDB Atlas keepalive for PRIME-CV.
// Atlas free (M0) clusters auto-pause after ~60 days with no activity.
// A scheduled run of this script connects and pings the cluster so the
// pause timer resets. No data is read or written.
//
// Usage: MONGO_URI=<connection string> node scripts/mongo-keepalive.mjs
import mongoose from "mongoose";

const uri = process.env.MONGO_URI;

if (!uri) {
  console.error("MONGO_URI is not set. Aborting keepalive ping.");
  process.exit(1);
}

try {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 15000 });
  const result = await mongoose.connection.db.admin().ping();
  if (result?.ok !== 1) {
    throw new Error(`Unexpected ping response: ${JSON.stringify(result)}`);
  }
  console.log(
    `MongoDB keepalive ping OK at ${new Date().toISOString()} ` +
      `(db: ${mongoose.connection.name || "default"})`,
  );
} catch (error) {
  console.error(`MongoDB keepalive ping FAILED: ${error.message}`);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect().catch(() => {});
}
