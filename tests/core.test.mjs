import test from "node:test";
import assert from "node:assert/strict";
import { parseAmount, validId, validDate } from "../app/lib/validation.mjs";
import { hashPassword, verifyPassword } from "../app/lib/password.mjs";

test("Store currency as exact integer hundredths", () => {
  assert.equal(parseAmount("123.45"), 12345);
  assert.equal(parseAmount("0.01"), 1);
  assert.equal(parseAmount("5.1"), 510);
  for (const input of ["0", "1.001", "-3", "1e3", "10000000", "", null])
    assert.equal(parseAmount(input), null);
});
test("Invoice dates and identifiers", () => {
  assert.ok(validDate("2024-02-29"));
  assert.ok(!validDate("2025-02-29"));
  assert.equal(validId("4"), 4);
  for (const value of [-5, 0, 0.2, 2147483648, "x"])
    assert.equal(validId(value), null);
});
test("A salted password hash only accepts the original password", async () => {
  const hash = await hashPassword("test value");
  assert.notEqual(hash, await hashPassword("test value"));
  assert.equal(await verifyPassword("test value", hash), true);
  assert.equal(await verifyPassword("other", hash), false);
});
