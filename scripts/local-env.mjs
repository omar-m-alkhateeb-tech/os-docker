import { randomBytes } from "node:crypto";
import { writeFileSync, existsSync } from "node:fs";
if (existsSync(".env.local")) {
  console.log("Keeping your existing .env.local file.");
} else {
  const dbPassword = randomBytes(20).toString("hex");
  const adminPassword = randomBytes(18).toString("base64url");
  const settings = [
    "LOCAL_DB_PASSWORD=" + dbPassword,
    "DATABASE_URL=postgresql://postgres:" +
      dbPassword +
      "@127.0.0.1:5433/daftari",
    "ADMIN_EMAIL=admin@example.com",
    "ADMIN_PASSWORD=" + adminPassword,
    "SEED_DEMO=true",
  ];
  writeFileSync(".env.local", settings.join("\n") + "\n", {
    flag: "wx",
    mode: 0o600,
  });
  console.log(
    "Local configuration created. Read ADMIN_EMAIL and ADMIN_PASSWORD in .env.local to sign in.",
  );
}
