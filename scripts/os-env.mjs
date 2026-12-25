import { randomBytes } from "node:crypto";
import { existsSync, writeFileSync } from "node:fs";

const file = ".env.os";
if (!existsSync(file)) {
  const settings = [
    "OS_DB_PASSWORD=" + randomBytes(24).toString("hex"),
    "OS_ADMIN_EMAIL=admin@example.com",
    "OS_ADMIN_PASSWORD=" + randomBytes(18).toString("base64url"),
  ];
  writeFileSync(file, settings.join("\n") + "\n", { flag: "wx", mode: 0o600 });
}
console.log("After startup, open http://localhost:3001 and sign in using OS_ADMIN_EMAIL and OS_ADMIN_PASSWORD from .env.os.");
