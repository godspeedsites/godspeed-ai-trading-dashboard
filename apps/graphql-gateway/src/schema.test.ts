import { test } from "node:test";
import assert from "node:assert/strict";
import { resolvers } from "./schema.js";

test("health resolver returns ok status", () => {
  const result = resolvers.Query.health();
  assert.strictEqual(result.status, "ok");
  assert.strictEqual(result.service, "graphql-gateway");
});
