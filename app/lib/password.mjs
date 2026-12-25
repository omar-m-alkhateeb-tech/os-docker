import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

function derive(password, salt) {
  return new Promise((resolve, reject) => {
    scrypt(
      password,
      salt,
      64,
      { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 },
      (err, key) => (err ? reject(err) : resolve(key)),
    );
  });
}
export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const key = await derive(password, salt);
  return salt + ":" + key.toString("hex");
}
export async function verifyPassword(password, stored) {
  const [salt, hex] = stored.split(":");
  const key = await derive(password, salt);
  return timingSafeEqual(key, Buffer.from(hex, "hex"));
}
